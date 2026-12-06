// Screenshot-to-text for the calculator (macOS, offline).
// Drag a box around an exam question; the recognised text goes to the clipboard,
// ready to paste into the question box. Uses Apple's on-device text recognition.
//
// Build once:   swiftc -O tools/ocr-screenshot.swift -o ocr-screenshot
// Run:          ./ocr-screenshot            (select a region with the mouse)
//               ./ocr-screenshot page.png   (read an image file instead)
import AppKit
import Vision

func imagePath() -> String? {
    if CommandLine.arguments.count > 1 { return CommandLine.arguments[1] }
    let tmp = NSTemporaryDirectory() + "ocr-\(getpid()).png"
    let p = Process()
    p.executableURL = URL(fileURLWithPath: "/usr/sbin/screencapture")
    p.arguments = ["-i", "-x", tmp]            // interactive region, no sound
    try? p.run(); p.waitUntilExit()
    return FileManager.default.fileExists(atPath: tmp) ? tmp : nil
}

guard let path = imagePath(),
      let img = NSImage(contentsOfFile: path),
      let cg = img.cgImage(forProposedRect: nil, context: nil, hints: nil) else {
    FileHandle.standardError.write("No image.\n".data(using: .utf8)!); exit(1)
}
let req = VNRecognizeTextRequest()
req.recognitionLevel = .accurate
req.usesLanguageCorrection = false            // keep symbols and units as printed
req.recognitionLanguages = ["en-US", "da-DK"]
try? VNImageRequestHandler(cgImage: cg).perform([req])
let lines = (req.results ?? []).compactMap { $0.topCandidates(1).first?.string }
let text = lines.joined(separator: "\n")
NSPasteboard.general.clearContents()
NSPasteboard.general.setString(text, forType: .string)
print(text)
if CommandLine.arguments.count == 1 { try? FileManager.default.removeItem(atPath: path) }
