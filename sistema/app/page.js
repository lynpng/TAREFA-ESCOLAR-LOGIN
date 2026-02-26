'use client';
import LoginForm from '@/components/loginName';

export default function Home() {
  return (
    <main>
      <img src="/img.jpg" className="bg" alt="background" />
      <LoginForm />
      <style jsx>{`
        .bg {
          width: 100%;
          height: 100vh;
          object-fit: cover;
          position: fixed;
          top: 0;
          left: 0;
          z-index: -1;
        }
      `}</style>
    </main>
  );
}