import os
from flask import Flask, render_template, request, redirect, url_for, flash

app = Flask(__name__)

app.secret_key = os.environ.get(
    "SECRET_KEY",
    "local-development-secret-key"
)


@app.route("/")
def home():
    return render_template("index.html")

# @app.route("/about")
# def about():
#     return staticmethod(style.css)


@app.route("/contact", methods=["POST"])
def contact():

    name = request.form.get("name", "").strip()
    email = request.form.get("email", "").strip()
    subject = request.form.get("subject", "").strip()
    message = request.form.get("message", "").strip()

    if not all([name, email, subject, message]):
        flash("Please fill in all fields.", "error")
        return redirect(url_for("home") + "#contact")

    print("New Contact Message")
    print("Name:", name)
    print("Email:", email)
    print("Subject:", subject)
    print("Message:", message)

    flash("Your message was received successfully!", "success")

    return redirect(url_for("home") + "#contact")


if __name__ == "__main__":
    app.run(debug=True)