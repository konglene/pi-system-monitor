This project runs on a Raspberry Pi 4.<br>It shows live system data through a Flask web app.<br>You see CPU, memory, disk, and uptime information in your browser.<br><br>

Goal<br>
• Create a working backend using Flask and Python<br>
• Display system data on a simple web page<br>
• Run everything on a Raspberry Pi without extra components<br><br>

Prototype<br>
• One page web dashboard<br>
• Flask gathers data from psutil<br>
• HTML and CSS show data in a clear layout<br><br>

Technologies<br>
• Raspberry Pi 4 as host and webserver<br>
• Python for backend logic<br>
• Flask for the web framework<br>
• psutil for system monitoring<br>
• HTML and CSS for frontend design<br>
• GitHub Projects for planning<br><br>

Competence areas<br>
• Development: Write Python code with loops, functions, and conditions<br>
• Operations: Set up and maintain Flask on a Raspberry Pi<br>
• User support: Provide a short guide to start and use the dashboard<br><br>

How it works<br>
• Flask runs on port 5000<br>
• psutil collects CPU, memory, and disk data<br>
• Flask sends the data to index.html<br>
• The page updates when you refresh it<br><br>

Folder structure<br>
pi-system-monitor<br>
│<br>
├── app.py<br>
├── templates/<br>
│   └── index.html<br>
├── static/<br>
│   └── style.css<br>
├── README.md<br>
└── requirements.txt<br><br>

Quick start<br>

1. Install Python 3 and pip on your Raspberry Pi<br>
2. Install Flask and psutil with pip install flask psutil<br>
3. Run app.py with python3 app.py<br>
4. Open a browser and go to [http://raspberrypi:5000](http://raspberrypi:5000)<br><br>

Tasks<br>
• Set up Flask server<br>
• Add psutil data collection<br>
• Build index.html<br>
• Test locally on Raspberry Pi<br>
• Commit all changes to GitHub<br><br>

End result<br>
A small web app shows your Raspberry Pi performance in real time.<br>
