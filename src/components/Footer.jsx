export default function Footer() {
  return (
    <footer className="relative mt-24 border-t border-white/10 bg-black text-white/70">
      <div className="absolute inset-x-0 -top-px h-px bg-gradient-to-r from-transparent via-emerald-400/40 to-transparent" />
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-10">
          <div>
            <h5 className="text-sm font-bold tracking-widest text-white/80">ABOUT</h5>
            <ul className="mt-4 space-y-2 text-sm">
              <li><a className="hover:text-white" href="#">Our Story</a></li>
              <li><a className="hover:text-white" href="#">Press</a></li>
              <li><a className="hover:text-white" href="#">Careers</a></li>
            </ul>
          </div>
          <div>
            <h5 className="text-sm font-bold tracking-widest text-white/80">FOR JOB SEEKERS</h5>
            <ul className="mt-4 space-y-2 text-sm">
              <li><a className="hover:text-white" href="#">Browse Jobs</a></li>
              <li><a className="hover:text-white" href="#">Remote Work Tips</a></li>
              <li><a className="hover:text-white" href="#">Success Stories</a></li>
            </ul>
          </div>
          <div>
            <h5 className="text-sm font-bold tracking-widest text-white/80">EMPLOYERS</h5>
            <ul className="mt-4 space-y-2 text-sm">
              <li><a className="hover:text-white" href="#">Post a Job</a></li>
              <li><a className="hover:text-white" href="#">Hiring Services</a></li>
              <li><a className="hover:text-white" href="#">Testimonials</a></li>
            </ul>
          </div>
          <div>
            <h5 className="text-sm font-bold tracking-widest text-white/80">CONNECT</h5>
            <ul className="mt-4 space-y-2 text-sm">
              <li><a className="hover:text-white" href="#">Contact</a></li>
              <li><a className="hover:text-white" href="#">Twitter</a></li>
              <li><a className="hover:text-white" href="#">LinkedIn</a></li>
            </ul>
          </div>
        </div>

        <div className="mt-14 flex flex-col sm:flex-row items-center justify-between gap-6">
          <p className="text-xs text-white/50">© {new Date().getFullYear()} AIonJobs. All rights reserved.</p>
          <div className="flex items-center gap-3 text-xs text-white/50">
            <a href="#" className="hover:text-white">Terms</a>
            <span>•</span>
            <a href="#" className="hover:text-white">Privacy</a>
            <span>•</span>
            <a href="#" className="hover:text-white">Cookies</a>
          </div>
        </div>
      </div>
    </footer>
  );
}
