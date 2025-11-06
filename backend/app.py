from flask import Flask, request, Response
from flask_cors import CORS
import json

app = Flask(__name__)
CORS(app)


@app.route("/api/upload-cv", methods=["POST"])
def upload_cv():
    # Get uploaded file and company info
    cv_file = request.files.get("cv")
    company_info = request.form.get("companyInfo")

    # Read PDF content
    pdf_content = cv_file.read()

    # Mock analysis data
    analysis_data = {
        "fileName": cv_file.filename,
        "overallScore": 75,
        "companyAffinityScore": 82,
        "companyInfo": company_info,
        "sections": [
            {
                "title": "Professional Summary",
                "generalScore": 85,
                "companyScore": 90,
                "generalFeedback": "Strong professional summary with clear career objectives.",
                "companyFeedback": "Excellent alignment with startup culture and React development experience highlighted.",
                "generalSuggestions": [
                    "Consider adding specific achievements",
                    "Quantify your impact where possible",
                ],
                "companySuggestions": [
                    "Emphasize startup experience more prominently",
                    "Add specific React project examples",
                ],
            },
            {
                "title": "Work Experience",
                "generalScore": 80,
                "companyScore": 88,
                "generalFeedback": "Good work history with relevant positions.",
                "companyFeedback": "Strong tech background with relevant React and JavaScript experience.",
                "generalSuggestions": [
                    "Add more quantifiable results",
                    "Use action verbs consistently",
                ],
                "companySuggestions": [
                    "Highlight agile/startup methodologies used",
                    "Showcase team collaboration in fast-paced environments",
                ],
            },
            {
                "title": "Education",
                "generalScore": 90,
                "companyScore": 85,
                "generalFeedback": "Excellent educational background clearly presented.",
                "companyFeedback": "Solid educational foundation, though practical experience matters more for this role.",
                "generalSuggestions": [
                    "Consider adding relevant coursework",
                    "Include GPA if above 3.5",
                ],
                "companySuggestions": [
                    "Add any bootcamps or online certifications",
                    "Mention computer science or web development courses",
                ],
            },
            {
                "title": "Skills",
                "generalScore": 65,
                "companyScore": 78,
                "generalFeedback": "Skills section needs improvement.",
                "companyFeedback": "Good match for React development, but could be better organized.",
                "generalSuggestions": [
                    "Add more technical skills",
                    "Organize skills by category",
                    "Include proficiency levels",
                ],
                "companySuggestions": [
                    "Prioritize React, TypeScript, and modern frameworks",
                    "Add relevant tools like Redux, Next.js, GraphQL",
                    "Include startup-relevant skills (MVP development, etc.)",
                ],
            },
            {
                "title": "Formatting & Structure",
                "generalScore": 70,
                "companyScore": 75,
                "generalFeedback": "Decent formatting but could be improved.",
                "companyFeedback": "Format works well for tech roles, modern and clean.",
                "generalSuggestions": [
                    "Ensure consistent spacing",
                    "Use bullet points effectively",
                    "Check for typos",
                ],
                "companySuggestions": [
                    "Consider a more modern tech-focused template",
                    "Add a GitHub/portfolio link prominently",
                    "Use a single-column layout for ATS compatibility",
                ],
            },
        ],
    }

    # Create multipart response
    boundary = "----WebKitFormBoundary7MA4YWxkTrZu0gW"
    response_body = (
        (
            f"--{boundary}\r\n"
            f'Content-Disposition: form-data; name="data"\r\n'
            f"Content-Type: application/json\r\n\r\n"
            f"{json.dumps(analysis_data)}\r\n"
            f"--{boundary}\r\n"
            f'Content-Disposition: form-data; name="pdf"; filename="modified_{cv_file.filename}"\r\n'
            f"Content-Type: application/pdf\r\n\r\n"
        ).encode()
        + pdf_content
        + f"\r\n--{boundary}--\r\n".encode()
    )

    return Response(response_body, mimetype=f"multipart/form-data; boundary={boundary}")


if __name__ == "__main__":
    app.run(debug=True, port=5000)
