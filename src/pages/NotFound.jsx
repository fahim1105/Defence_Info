import { Link } from 'react-router-dom'

export default function NotFound() {
  return (
    <div className="flex flex-col items-center justify-center min-h-[70vh] gap-4 text-center px-4">
      <p className="text-8xl font-black text-primary">404</p>
      <h1 className="text-3xl font-bold">পেজ পাওয়া যায়নি</h1>
      <p className="text-base-content/60">আপনি যে পেজটি খুঁজছেন সেটি বিদ্যমান নেই।</p>
      <Link to="/" className="btn btn-primary mt-2">হোমে ফিরুন</Link>
    </div>
  )
}
