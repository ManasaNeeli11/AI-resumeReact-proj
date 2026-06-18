from rest_framework.decorators import api_view
from rest_framework.response import Response

import PyPDF2
from docx import Document


@api_view(["POST"])
def upload_resume(request):

    uploaded_file = request.FILES.get("resume")
    job_description = request.POST.get("job_description", "")

    if not uploaded_file:
        return Response({"error": "No file uploaded"})

    text = ""

    if uploaded_file.name.endswith(".pdf"):

        reader = PyPDF2.PdfReader(uploaded_file)

        for page in reader.pages:
            page_text = page.extract_text()

            if page_text:
                text += page_text

    elif uploaded_file.name.endswith(".docx"):

        doc = Document(uploaded_file)

        for para in doc.paragraphs:
            text += para.text + "\n"

    else:
        return Response(
            {"error": "Only PDF and DOCX files supported"}
        )

    resume = text.lower()
    jd = job_description.lower()

    keywords = list(set(jd.split()))

    matched = []
    missing = []

    for word in keywords:

        if len(word) < 3:
            continue

        if word in resume:
            matched.append(word)
        else:
            missing.append(word)

    total = len(matched) + len(missing)

    score = 0

    if total > 0:
        score = round((len(matched) / total) * 100)

    return Response({
        "resume_text": text,
        "ats_score": score,
        "matched_skills": matched,
        "missing_skills": missing,
    })