// Prints the text of a PDF the way macOS Preview copies it (PDFKit).
// Build: swiftc -O tools/pdftext.swift -o pdftext      Run: ./pdftext exam.pdf
import PDFKit
guard CommandLine.arguments.count > 1, let d = PDFDocument(url: URL(fileURLWithPath: CommandLine.arguments[1])) else { exit(1) }
for i in 0..<d.pageCount { print(d.page(at: i)?.string ?? "") }
