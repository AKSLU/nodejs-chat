import React, { useState, useRef, useEffect } from 'react';
import './App.css';

function App() {
  const [messages, setMessages] = useState([
    {
      from: 'ai',
      text: 'Привет! Я ваш ИИ-помощник. Чем могу помочь?',
      time: new Date(),
      avatar: 'https://avatars.mds.yandex.net/i?id=0751cc2861fb24ec863ee1f305cd2bad_l-4033188-images-thumbs&n=13', 
    },
  ]);
  const [input, setInput] = useState('');
  const messagesEndRef = useRef(null);

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages]);

  const sendMessage = () => {
    if (!input.trim()) return;

    const userMessage = {
      from: 'user',
      text: input,
      time: new Date(),
      avatar: 'https://cdn.pixabay.com/photo/2022/01/17/13/57/tiger-6944778_1280.jpg',
    };
    setMessages(prev => [...prev, userMessage]);
    setInput('');

    setTimeout(() => {
      const aiMessage = {
        from: 'ai',
        text: `Вы сказали: "${input}"`,
        time: new Date(),
        avatar: 'https://avatars.mds.yandex.net/i?id=0751cc2861fb24ec863ee1f305cd2bad_l-4033188-images-thumbs&n=13',
      };
      setMessages(prev => [...prev, aiMessage]);
    }, 800);
  };

  const formatTime = (date) =>
    date.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });

  return (
    <div className="app">
      <div className="chat">
        <div className="chat-header">
          <h3>ИИ-помощник</h3>
        </div>

        <div className="chat-messages">
          {messages.map((msg, idx) => (
            <div key={idx} className={`message ${msg.from}`}>
              <img src={msg.avatar} alt="avatar" className="avatar" />
              <div>
                <div className="message-text">{msg.text}</div>
                <div className="message-time">{formatTime(msg.time)}</div>
              </div>
            </div>
          ))}
          <div ref={messagesEndRef} />
        </div>

        <div className="chat-input">
          <input
            type="text"
            placeholder="Напишите сообщение..."
            value={input}
            onChange={(e) => setInput(e.target.value)}
            onKeyDown={(e) => e.key === 'Enter' && sendMessage()}
          />
          <button onClick={sendMessage}>Отправить</button>
        </div>
      </div>
    </div>
  );
}

export default App;
