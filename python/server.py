import json
import os
import sys
from http.server import SimpleHTTPRequestHandler, HTTPServer

# Find the main SmartCV project folder
PROJECT_ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))

# Allow Python to find our job_matcher.py file
sys.path.insert(0, PROJECT_ROOT)

from python.job_matcher import analyze_match


class SmartCVHandler(SimpleHTTPRequestHandler):

    def do_POST(self):

        if self.path == "/api/match":

            # Read the data sent by JavaScript
            content_length = int(self.headers["Content-Length"])
            request_data = self.rfile.read(content_length)

            # Convert JSON data into Python data
            data = json.loads(request_data.decode("utf-8"))

            # Get skills and job description
            candidate_skills = data["candidate_skills"]
            job_description = data["job_description"]

            # Run our Python job matching function
            result = analyze_match(candidate_skills, job_description)

            # Send the result back as JSON
            response = json.dumps(result).encode("utf-8")

            self.send_response(200)
            self.send_header("Content-Type", "application/json")
            self.end_headers()
            self.wfile.write(response)


# Start the server
server = HTTPServer(("localhost", 8000), SmartCVHandler)

print("SmartCV server is running at http://localhost:8000")

server.serve_forever()