.social-container {
  background: linear-gradient(
    -45deg,
    #6a11cb,
    #2575fc,
    #00c6ff,
    #7f00ff
  );
  background-size: 400% 400%;
  animation: gradientMove 12s ease infinite;
  border-radius: 20px;
  padding: 40px;
  box-shadow: 0 15px 35px rgba(0,0,0,0.2);
}

@keyframes gradientMove {
  0% { background-position: 0% 50%; }
  50% { background-position: 100% 50%; }
  100% { background-position: 0% 50%; }
}
