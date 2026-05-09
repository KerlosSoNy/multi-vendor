from flask import Flask, request, jsonify
import subprocess
import re

app = Flask(__name__)

def get_mac_from_arp(ip):
    try:
        # Force ARP entry
        subprocess.call(f"ping -n 1 {ip}", shell=True)

        output = subprocess.check_output(f"arp -a {ip}", shell=True).decode()
        match = re.search(r"(([0-9a-f]{2}-){5}[0-9a-f]{2})", output.lower())
        if match:
            return match.group(0)
    except:
        pass
    return "MAC not found"

@app.route("/get-mac")
def get_mac():
    client_ip = request.remote_addr
    mac_address = get_mac_from_arp(client_ip)
    return jsonify({
        "ip": client_ip,
        "mac": mac_address
    })

if __name__ == "__main__":
    app.run(host="0.0.0.0", port=5050, debug=True)