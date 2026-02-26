'use client';
import { useState } from 'react';

export default function LoginForm() {
  const [gmail, setGmail] = useState('');
  const [password, setPassword] = useState('');
  const [mensagem, setMensagem] = useState('');

  const handleSubmit = async (e) => {
    e.preventDefault();
    
    try {
      const response = await fetch('/api/login', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ gmail, password })
      });
      
      const data = await response.json();
      setMensagem(data.mensagem || data.erro);
      
      if (data.sucesso) {
        setGmail('');
        setPassword('');
      }
    } catch (error) {
      setMensagem('Erro ao conectar: ' + error.message);
    }
  };

  return (
    <div>
      <h1 className='titulo'>Login</h1>
      <div className="box-1">
        <div className="box">
          <form onSubmit={handleSubmit}>
            <div>
              <input 
                type="email" 
                placeholder="gmail" 
                value={gmail}
                onChange={(e) => setGmail(e.target.value)}
                required 
              />
            </div>
            <div>
              <input 
                type="password" 
                placeholder="password" 
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                required 
              />
            </div>
            <button type="submit">Entrar</button>
          </form>
          {mensagem && <p>{mensagem}</p>}
        </div>
      </div>

      <style jsx>{`
        @import url('https://fonts.googleapis.com/css2?family=Cal+Sans&display=swap');
        
        .box-1 {
          display: flex;
          justify-content: center;
          align-items: center;
          min-height: 80vh;
        }

        .box {
          display: flex;
          justify-content: center;
          align-items: center;
          background: rgba(0, 0, 0, 0.5);
          width: 50%;
          border-radius: 10px;
          padding: 40px;
          opacity: 0.9;
        }

        .titulo {
          font-family: "Cal Sans", sans-serif;
          text-align: center;
          margin-bottom: 25px;
        position: relative;
  top: 200px;
        }

        form {
          width: 100%;
        }

        input {
          width: 100%;
          padding: 10px;
          margin-bottom: 15px;
          border: 1px solid rgba(0, 0, 0, 0.5);
          border-radius: 5px;
          opacity: 0.6;
        }

        button {
          width: 100%;
          padding: 10px;
          background: #000000;
          color: white;
          border: none;
          border-radius: 5px;
          cursor: pointer;
          font-family: "Cal Sans", sans-serif;
          opacity: 0.8;
        }
      `}</style>
    </div>
  );
}
