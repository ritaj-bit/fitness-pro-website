from flask import Flask, render_template, request, redirect
import sqlite3

app = Flask(__name__)

def insert_user(fname, lname, email, password, age, gender, level, goal):
    conn = sqlite3.connect("/home/Progect0001/Fitness Challenge/fitness.db")
    cur = conn.cursor()

    cur.execute("""
        INSERT INTO users (fname, lname, email, password, age, gender, level, goal)
        VALUES (?, ?, ?, ?, ?, ?, ?, ?)
    """, (fname, lname, email, password, age, gender, level, goal))

    conn.commit()
    conn.close()

@app.route("/")
def index():
    return render_template("index.html")

@app.route('/challengesLIST')
def challenges():
    return render_template("challengesLIST.html")

@app.route("/register", methods=["GET", "POST"])
def register():
    if request.method == "POST":
        fname = request.form.get("fname")
        lname = request.form.get("lname")
        email = request.form.get("email")
        password = request.form.get("password")
        age = request.form.get("age")
        gender = request.form.get("gender")
        level = request.form.get("level")
        goal = request.form.get("goal")

        insert_user(fname, lname, email, password, age, gender, level, goal)

        return redirect("/success")

    return render_template("register.html")

@app.route("/success")
def success():
    return render_template("success.html")

@app.route("/admin")
def admin():
    conn = sqlite3.connect("/home/Progect0001/Fitness Challenge/fitness.db")
    cur = conn.cursor()
    cur.execute("SELECT id, fname, lname, email, age, gender, level, goal FROM users")
    users = cur.fetchall()
    conn.close()

    return render_template("admin.html", users=users)

@app.route('/challengOUT')
def challeng_out():
    return render_template("challengOUT.html")

@app.route("/delete/<int:user_id>")
def delete_user(user_id):
    conn = sqlite3.connect("/home/Progect0001/Fitness Challenge/fitness.db")
    cur = conn.cursor()
    cur.execute("DELETE FROM users WHERE id = ?", (user_id,))
    conn.commit()
    conn.close()
    return redirect("/admin")


if __name__ == "__main__":
    app.run(debug=True)
