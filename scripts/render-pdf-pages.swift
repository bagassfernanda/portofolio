import AppKit
import PDFKit

let args = CommandLine.arguments
guard args.count == 4 else {
  fputs("Usage: render-pdf-pages.swift <input.pdf> <output-dir> <basename>\n", stderr)
  exit(1)
}

let inputURL = URL(fileURLWithPath: args[1])
let outputURL = URL(fileURLWithPath: args[2], isDirectory: true)
let basename = args[3]

guard let document = PDFDocument(url: inputURL) else {
  fputs("Could not open PDF: \(args[1])\n", stderr)
  exit(1)
}

try FileManager.default.createDirectory(at: outputURL, withIntermediateDirectories: true)

for index in 0..<document.pageCount {
  guard let page = document.page(at: index) else { continue }

  let bounds = page.bounds(for: .mediaBox)
  let targetWidth: CGFloat = 1800
  let size = NSSize(width: targetWidth, height: targetWidth * bounds.height / bounds.width)
  let image = page.thumbnail(of: size, for: .mediaBox)

  guard
    let tiff = image.tiffRepresentation,
    let bitmap = NSBitmapImageRep(data: tiff),
    let png = bitmap.representation(using: .png, properties: [:])
  else {
    continue
  }

  let fileURL = outputURL.appendingPathComponent("\(basename)-page-\(index + 1).png")
  try png.write(to: fileURL)
  print(fileURL.path)
}
