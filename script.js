body {
  font-family: Arial, sans-serif;
  margin: 0;
  background-color: #f4f4f4;
  color: #333;
}

header {
  background-color: #111;
  color: white;
  padding: 20px;
  text-align: center;
}

nav ul {
  list-style: none;
  padding: 0;
}

nav ul li {
  display: inline-block;
  margin: 0 15px;
}

nav ul li a {
  color: white;
  text-decoration: none;
}

nav ul li a.active,
nav ul li a:hover {
  color: #ff6600;
}

.hero {
  background: url('https://images.unsplash.com/photo-1554284126-aa88f22d8b74') center/cover no-repeat;
  text-align: center;
  padding: 100px 20px;
  color: white;
}

.hero h2 {
  font-size: 40px;
}

.hero p {
  font-size: 18px;
  margin: 10px 0 20px;
}

button {
  padding: 10px 20px;
  background-color: #ff6600;
  border: none;
  color: white;
  cursor: pointer;
  font-size: 16px;
}

.programs {
  padding: 40px 20px;
  text-align: center;
}

.program-list {
  display: flex;
  justify-content: center;
  gap: 20px;
  flex-wrap: wrap;
}

.program-card {
  background-color: white;
  border-radius: 8px;
  width: 250px;
  padding: 20px;
  box-shadow: 0 0 5px rgba(0,0,0,0.2);
}

footer {
  background-color: #111;
  color: white;
  text-align: center;
  padding: 15px;
  margin-top: 30px;
}
