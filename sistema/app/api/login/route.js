import db from '@/lib/db';
import { NextResponse } from 'next/server';

export async function POST(request) {
  try {
    const { gmail, password } = await request.json();

    return new Promise((resolve) => {
      db.get(
        'SELECT * FROM usuarios WHERE gmail = ? AND senha = ?',
        [gmail, password],
        (err, row) => {
          if (err) {
            resolve(NextResponse.json({ erro: err.message }, { status: 500 }));
          } else if (row) {
            resolve(NextResponse.json({ sucesso: true, mensagem: 'Login bem-sucedido!' }));
          } else {
            resolve(NextResponse.json({ sucesso: false, erro: 'Email ou senha incorretos' }, { status: 401 }));
          }
        }
      );
    });
  } catch (error) {
    return NextResponse.json({ erro: error.message }, { status: 500 });
  }
}
