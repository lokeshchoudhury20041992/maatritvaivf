import Link from 'next/link';
import { Phone } from 'lucide-react';

export default function CTA({ title = "Contact the Clinic", subtitle = "Call or message Maatritva IVF to enquire about appointment availability." }: { title?: string; subtitle?: string }) {
  return (
    <div className="relative overflow-hidden bg-gradient-to-br from-white to-rose-pale/30 rounded-[40px] p-12 lg:p-20 text-center my-20 border border-rose-pale shadow-2xl">
      <div className="absolute top-0 right-0 -mt-10 -mr-10 w-40 h-40 bg-rose-deep/5 rounded-full blur-2xl" />
      <div className="absolute bottom-0 left-0 -mb-10 -ml-10 w-40 h-40 bg-gold/10 rounded-full blur-2xl" />
      
      <div className="relative z-10">
        <h3 className="font-heading text-3xl md:text-4xl font-bold text-navy mb-6 leading-tight">{title}</h3>
        <p className="text-gray-600 text-lg md:text-xl mb-12 max-w-3xl mx-auto font-medium leading-relaxed">{subtitle}</p>
        
        <div className="flex flex-col sm:flex-row justify-center items-center gap-6">
          <Link 
            href="tel:+918100343839" 
            className="group h-12 px-7 bg-rose-deep text-white rounded-full font-semibold text-[15px] hover:bg-[#9e3a5e] shadow-lg shadow-rose-deep/25 transition-all active:scale-95 flex items-center justify-center gap-2 w-full sm:w-auto"
          >
            <Phone className="w-4 h-4" />
            +91 8100343839 / +91 8100353839
          </Link>
          <Link 
            href="https://wa.me/918100343839" 
            className="group h-12 px-7 bg-navy text-white rounded-full font-semibold text-[15px] hover:bg-navy-light shadow-lg transition-all active:scale-95 flex items-center justify-center gap-2 w-full sm:w-auto"
          >
            <span className="w-5 h-5 flex items-center justify-center bg-green-500 rounded-full text-white text-[10px] font-bold">W</span>
            WhatsApp Now
          </Link>
        </div>
      </div>
    </div>
  );
}
