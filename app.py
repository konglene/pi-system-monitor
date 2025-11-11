from flask import Flask, render_template
import psutil, time, datetime

app = Flask(__name__)

def get_system_info():
    return {
        "cpu": psutil.cpu_percent(interval=1),
        "memory": psutil.virtual_memory().percent,
        "disk": psutil.disk_usage("/").percent,
        "uptime": str(datetime.timedelta(seconds=time.time() - psutil.boot_time()))
    }

@app.route("/")
def index():
    info = get_system_info()
    return render_template("index.html", info=info)

if __name__ == "__main__":
    app.run(host="0.0.0.0", port=5000)
