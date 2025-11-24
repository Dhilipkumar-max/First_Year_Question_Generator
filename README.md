# Question Paper Maker

A React-based application for creating question papers and answer keys with PDF and DOC export functionality. This tool is designed for educational institutions to streamline the process of creating assessment papers.

## Features

- Create question papers for different categories (Cat-1, Cat-2, Cat-3)
- Semester 1 subject support
- Real-time preview of question papers and answer keys
- Export to PDF and DOC formats
- Answer key generation
- Image upload support for questions
- Key answer section for each question

## Supported Subjects (Semester 1)

- Tamil
- English
- Statistics and Numeric
- C
- Chemistry
- EG (Engineering Graphics)
- Physics
- BEEE (Basic Electrical and Electronics Engineering)
- Python

## Question Paper Layout

### Structure

The question paper follows a standardized format with two main parts:

#### Part A
- 6 questions per unit (2 marks each)
- Total: 12 marks per unit
- Level options: Understand, Remember

#### Part B
- 1 question per unit with two sub-questions (a) and (b)
- Total: 13 marks per unit
- Level options: Understand, Remember, Apply, Analyze

### Categories

1. **Cat-1**
   - Units 1 and 2
   - Total Marks: 50
   - Time: 90 minutes

2. **Cat-2**
   - Unit 3
   - Total Marks: 25
   - Time: 45 minutes

3. **Cat-3**
   - Units 4 and 5
   - Total Marks: 50
   - Time: 90 minutes

### Question Numbering

- Part A: Unit.Number (e.g., 1.1, 1.2, ..., 1.6)
- Part B: Unit.7 for both sub-questions (e.g., 1.7 (a), 1.7 (b))

## Usage

1. Select Category (Cat-1, Cat-2, or Cat-3)
2. Select Semester (1 only)
3. Select Subject from the supported list
4. Enter questions and answers in the provided fields
5. Use "Key Answer" button to show/hide answer fields
6. Upload images if needed using "Upload Pic" button
7. Click "Submit & Download" to generate and download:
   - Question Paper (PDF)
   - Question Paper (DOC)
   - Answer Key (PDF)
   - Answer Key (DOC)

## Preview Feature

The application provides real-time previews of both the question paper and answer key at the bottom of the page. The previews update as you make changes to the questions and answers.

## Technical Details

### Dependencies

- React
- html2pdf.js
- jspdf
- html2canvas

### Export Formats

- PDF: Generated using html2pdf.js with proper formatting
- DOC: HTML format saved with .doc extension

### File Naming

Files are automatically named using the pattern:
- Question Paper: `{Subject}_{Category}.{pdf/doc}`
- Answer Key: `{Subject}_{Category}_AnswerKey.{pdf/doc}`

## Deployment

The application is deployed on GitHub Pages and can be accessed at:
[https://dhilipkumar2006.github.io/Question](https://dhilipkumar2006.github.io/Question)

## Development

To run the application locally:

1. Install dependencies:
   ```
   npm install
   ```

2. Start the development server:
   ```
   npm start
   ```

3. The application will be available at http://localhost:3000

## Contributing

This project is maintained by Dhilip Kumar. For major changes, please fork the repository and create a pull request.

## License

This project is open source and available under the MIT License.