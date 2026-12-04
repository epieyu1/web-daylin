import Foundation
import Vision
import CoreImage
import AppKit

let args = CommandLine.arguments
guard args.count >= 3 else {
    fputs("Usage: cutout-models.swift <input_dir> <output_dir> <file1> <file2> ...\n", stderr)
    exit(1)
}

let inputDir = URL(fileURLWithPath: args[1])
let outputDir = URL(fileURLWithPath: args[2])
try FileManager.default.createDirectory(at: outputDir, withIntermediateDirectories: true)

let ciContext = CIContext()

for i in 3..<args.count {
    let entry = args[i]
    let parts = entry.split(separator: ":")
    guard parts.count == 2 else { continue }
    let outName = String(parts[0])
    let srcName = String(parts[1])

    let srcURL = inputDir.appendingPathComponent(srcName)
    let dstURL = outputDir.appendingPathComponent("\(outName).png")

    guard let inputImage = CIImage(contentsOf: srcURL) else {
        fputs("Failed to load \(srcName)\n", stderr)
        continue
    }

    let request = VNGenerateForegroundInstanceMaskRequest()
    let handler = VNImageRequestHandler(ciImage: inputImage, options: [:])
    do {
        try handler.perform([request])
        guard let result = request.results?.first else {
            fputs("No mask for \(srcName)\n", stderr)
            continue
        }
        let maskPixelBuffer = try result.generateScaledMaskForImage(forInstances: result.allInstances, from: handler)
        let maskImage = CIImage(cvPixelBuffer: maskPixelBuffer)

        let blendFilter = CIFilter(name: "CIBlendWithMask")!
        blendFilter.setValue(inputImage, forKey: kCIInputImageKey)
        blendFilter.setValue(CIImage.empty(), forKey: kCIInputBackgroundImageKey)
        blendFilter.setValue(maskImage, forKey: kCIInputMaskImageKey)

        guard let outputCI = blendFilter.outputImage,
              let cgImage = ciContext.createCGImage(outputCI, from: inputImage.extent) else {
            fputs("Failed to render \(srcName)\n", stderr)
            continue
        }

        let bitmap = NSBitmapImageRep(cgImage: cgImage)
        if let pngData = bitmap.representation(using: .png, properties: [:]) {
            try pngData.write(to: dstURL)
            print("Cutout OK: \(outName).png from \(srcName)")
        }
    } catch {
        fputs("Error on \(srcName): \(error)\n", stderr)
    }
}
