
import React, { useState } from 'react';

const ConsultationPage: React.FC = () => {
  const [selectedSlot, setSelectedSlot] = useState<string | null>(null);
  const [message, setMessage] = useState('');

  const slots = [
    { id: '1', time: '10:00 AM', date: 'Oct 12', available: true },
    { id: '2', time: '02:00 PM', date: 'Oct 12', available: true },
    { id: '3', time: '11:00 AM', date: 'Oct 13', available: false },
    { id: '4', time: '04:00 PM', date: 'Oct 14', available: true },
    { id: '5', time: '09:00 AM', date: 'Oct 15', available: true },
  ];

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    alert('Consultation request sent. Our team will reach out shortly.');
  };

  return (
    <div className="pt-32 pb-20 px-6 max-w-4xl mx-auto">
      <div className="text-center mb-16">
        <h1 className="text-6xl font-bold uppercase tracking-tighter mb-4">Direct Access</h1>
        <p className="text-gray-500 font-serif italic text-lg max-w-xl mx-auto">
          Private one-on-one sessions for strategic design, brand philosophy, and future-casting.
        </p>
      </div>

      <div className="grid md:grid-cols-2 gap-16">
        <div className="space-y-8">
          <h2 className="text-xl font-bold uppercase tracking-widest border-b border-white/10 pb-4">Schedule a Session</h2>
          <div className="space-y-4">
            {slots.map((slot) => (
              <button
                key={slot.id}
                disabled={!slot.available}
                onClick={() => setSelectedSlot(slot.id)}
                className={`w-full p-6 border text-left flex justify-between items-center transition-all ${
                  !slot.available 
                    ? 'border-white/5 opacity-30 cursor-not-allowed' 
                    : selectedSlot === slot.id
                      ? 'border-white bg-white text-black'
                      : 'border-white/10 hover:border-white/40'
                }`}
              >
                <div>
                  <span className="block text-xs font-bold opacity-60 uppercase">{slot.date}</span>
                  <span className="text-lg font-bold uppercase tracking-tight">{slot.time}</span>
                </div>
                <div className="text-xs font-bold uppercase tracking-widest">
                  {slot.available ? 'Available' : 'Booked'}
                </div>
              </button>
            ))}
          </div>
        </div>

        <form onSubmit={handleSubmit} className="space-y-6 bg-white/5 p-8 border border-white/5">
          <div>
            <label className="block text-[10px] uppercase font-bold tracking-[0.2em] mb-2 text-gray-500">Consultation Topic</label>
            <select className="w-full bg-black/40 border border-white/10 p-4 text-white text-sm focus:outline-none focus:border-white">
              <option>Digital Strategy</option>
              <option>Visual Identity</option>
              <option>Creative Direction</option>
              <option>Other</option>
            </select>
          </div>
          <div>
            <label className="block text-[10px] uppercase font-bold tracking-[0.2em] mb-2 text-gray-500">Message to the Collective</label>
            <textarea
              required
              rows={4}
              value={message}
              onChange={(e) => setMessage(e.target.value)}
              placeholder="Tell us what you're working on..."
              className="w-full bg-black/40 border border-white/10 p-4 text-white text-sm focus:outline-none focus:border-white resize-none"
            />
          </div>
          <button
            type="submit"
            disabled={!selectedSlot}
            className={`w-full py-4 text-xs font-bold uppercase tracking-[0.3em] transition-all ${
              selectedSlot 
                ? 'bg-white text-black hover:bg-gray-200' 
                : 'bg-white/10 text-gray-500 cursor-not-allowed'
            }`}
          >
            Request Appointment
          </button>
          {!selectedSlot && (
            <p className="text-[10px] text-center uppercase tracking-widest text-gray-600">Please select a time slot first</p>
          )}
        </form>
      </div>

      {/* Expert Profile */}
      <div className="mt-24 flex flex-col md:flex-row items-center gap-12 p-8 border border-white/5">
         <div className="w-32 h-32 rounded-full overflow-hidden border-2 border-white/20">
            <img src="https://picsum.photos/id/64/300/300?grayscale" alt="Expert" className="w-full h-full object-cover" />
         </div>
         <div>
            <h4 className="text-2xl font-bold uppercase tracking-tight">Lead Strategist</h4>
            <p className="text-gray-500 max-w-lg mt-2 leading-relaxed">
              Sessions are led by ThUMBS founding members with over 15 years of experience in global brand architecture and sensory design.
            </p>
         </div>
      </div>
    </div>
  );
};

export default ConsultationPage;
