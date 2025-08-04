body {
  margin: 0;
  padding: 0;
  font-family: 'Segoe UI', sans-serif;
  background: linear-gradient(to bottom, #ffdde1, #ee9ca7);
  overflow: hidden;
}

.container {
  text-align: center;
  padding-top: 10vh;
  color: white;
  position: relative;
  z-index: 1;
}

.main-text {
  font-size: 4rem;
  font-weight: bold;
  color: #fff;
  text-shadow: 0 0 20px #ff69b4;
  animation: glow 2s infinite alternate;
}

.headline {
  font-size: 1.5rem;
  margin-top: 1rem;
  color: #fff8f8;
  animation: fadeIn 2s ease-in-out;
}

.name {
  font-weight: bold;
  color: #ff4081;
}

#openBtn {
  margin-top: 3rem;
  font-size: 1.2rem;
  padding: 12px 24px;
  border: none;
  border-radius: 30px;
  background: #ff69b4;
  color: white;
  cursor: pointer;
  box-shadow: 0 0 15px #ff69b4;
  transition: all 0.3s ease;
  animation: popIn 1s ease-in-out;
}

#openBtn:hover {
  background: #ff1493;
  box-shadow: 0 0 30px #ff1493;
}

#balloon-container {
  position: absolute;
  bottom: 0;
  width: 100%;
  height: 100%;
  pointer-events: none;
  overflow: hidden;
  z-index: 0;
}

@keyframes glow {
  from {
    text-shadow: 0 0 10px #ff69b4;
  }
  to {
    text-shadow: 0 0 30px #ff69b4, 0 0 40px #ff69b4;
  }
}

@keyframes fadeIn {
  from { opacity: 0; transform: translateY(20px); }
  to { opacity: 1; transform: translateY(0); }
}

@keyframes popIn {
  from { transform: scale(0.5); opacity: 0; }
  to { transform: scale(1); opacity: 1; }
}