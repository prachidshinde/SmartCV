import PyPDF2

def extract_text_from_pdf(pdf_path):

    text = ""

    with open(pdf_path, "rb") as file:

        reader = PyPDF2.PdfReader(file)

        for page in reader.pages:
            text += page.extract_text() or ""

    return text

if __name__ == "__main__":
    print("PDF reader started!")

    text = extract_text_from_pdf("sample_resume.pdf")

    if text.strip():
        print("Extracted text:")
        print(text)
    else:
        print("No selectable text found in this PDF.")