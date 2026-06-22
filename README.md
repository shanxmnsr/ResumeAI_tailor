# ResumeAI Tailor

## Project Overview

ResumeAI Tailor is an AI-powered resume optimization platform designed to help job seekers customize their resumes for specific job descriptions.

The system analyzes a candidate's resume against a target job description, identifies missing keywords and skills, suggests improvements, estimates ATS compatibility, and generates an optimized version of the resume.

This project demonstrates:

* AI-powered text analysis
* Resume-to-job matching
* PDF processing workflows
* Prompt engineering with LLMs
* Modern full-stack web development
* Responsive user experience design

---

# Live Deployment

## Public Working URL

https://resume-ai-tailor.vercel.app/

---

# Why Resume Tailoring Matters

Many companies use Applicant Tracking Systems (ATS) to filter resumes before they reach recruiters.

A generic resume often:

* Misses important keywords
* Scores poorly in ATS systems
* Fails to match job requirements
* Reduces interview opportunities

ResumeAI Tailor helps candidates improve resume relevance for specific roles.

---

# Core Features

## Resume Upload System

Users can upload their existing resume in PDF format.

The application extracts and processes resume content for AI analysis.

---

## Job Description Analysis

Users provide a target job description.

The system analyzes required skills, technologies, responsibilities, and keywords.

---

## AI Resume Optimization

Using Llama 3 via Groq API, the application:

* Compares resume content with job requirements
* Identifies missing keywords
* Suggests improvements
* Generates an optimized resume version

---

## ATS Score Estimation

The platform provides an estimated ATS compatibility score based on alignment between the resume and job description.

---

## Before vs After Comparison

Users can review:

* Original resume content
* AI-generated improvements
* Suggested modifications

before downloading the optimized version.

---

## PDF Export

The optimized resume can be exported and downloaded as a PDF.

---

# Application Workflow

The system automatically performs:

1. Upload Resume PDF
2. Extract Resume Content
3. Analyze Job Description
4. Compare Resume with Job Requirements
5. Generate AI Suggestions
6. Calculate ATS Score Estimate
7. Generate Optimized Resume
8. Download Final Resume

---

# System Architecture

```text
Resume PDF
      ↓
PDF Parser
      ↓
Resume Content Extraction
      ↓
Job Description Input
      ↓
Groq API (Llama 3)
      ↓
Resume Analysis Engine
      ↓
ATS Score Estimation
      ↓
Optimized Resume Generation
      ↓
PDF Export
```

---

# Tech Stack

## Frontend

* Next.js 15
* React 19
* TypeScript
* Tailwind CSS

---

## AI

* Groq API
* Llama 3

---

## PDF Processing

* pdf-parse
* pdf-lib

---

## Deployment

* Vercel

---

# Project Structure

```text
app/
│
├── api/
│   ├── optimize-resume/
│   └── generate-pdf/
│
├── page.tsx
│
components/
│
├── Hero.tsx
├── Navbar.tsx
├── ResumeForm.tsx
│
public/
│
└── README.md
```

---

# Key Engineering Concepts Used

* Large Language Models (LLMs)
* Prompt Engineering
* PDF Parsing
* File Upload Handling
* API Route Development
* Client-Server Communication
* Responsive UI Design
* AI-Assisted Content Optimization

---

# Challenges Solved

* Extracting text from uploaded PDFs
* Matching resumes against job descriptions
* Generating structured AI improvements
* Estimating ATS compatibility
* Creating downloadable optimized resumes
* Managing large text inputs efficiently

---

# Author

## Shania


# Support

If you found this project useful, consider giving it a star on GitHub.
