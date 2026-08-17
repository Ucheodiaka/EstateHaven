import React from 'react';
import { useApp } from '../context/AppContext';
import {
  X,
  Calendar as CalendarIcon,
  Clock,
  MapPin,
  Phone,
  Video,
  User,
  CheckCircle2,
  XCircle,
  Download,
  Share2
} from 'lucide-react';

export const ViewingCalendarModal: React.FC = () => {
  const {
    t,
    activeModal,
    setActiveModal,
    bookings,
    cancelBooking,
    showToast
  } = useApp();

  if (activeModal !== 'calendar') return null;

  const exportToCalendar = (title: string, date: string, time: string) => {
    showToast(
      "Calendar Exported",
      `Viewing for "${title}" on ${date} at ${time} ready for Google Calendar / iCal.`,
      "success"
    );
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-md animate-fade-in">
      <div className="bg-[#0d0d0d] rounded-3xl shadow-2xl border border-[#1a1a1a] w-full max-w-3xl max-h-[85vh] flex flex-col overflow-hidden text-[#e0e0e0]">
        
        {/* Modal Header */}
        <div className="px-6 py-4 border-b border-[#1f1f1f] flex items-center justify-between shrink-0 bg-[#080808]">
          <div className="flex items-center gap-2">
            <div className="p-2 bg-[#1a1810] text-[#d4af37] border border-[#d4af37]/30 rounded-xl">
              <CalendarIcon className="w-5 h-5" />
            </div>
            <div>
              <h3 className="text-base font-serif font-bold text-[#e0e0e0]">
                {t.navCalendar}
              </h3>
              <p className="text-xs text-[#888888]">Manage your scheduled property tour appointments</p>
            </div>
          </div>
          <button
            onClick={() => setActiveModal('none')}
            className="p-2 rounded-xl text-[#666666] hover:text-white hover:bg-[#151515]"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Bookings List */}
        <div className="p-6 overflow-y-auto space-y-4">
          {bookings.length === 0 ? (
            <div className="py-12 text-center text-xs text-[#666666] space-y-3">
              <CalendarIcon className="w-10 h-10 text-[#333333] mx-auto" />
              <p>No viewings scheduled yet.</p>
              <p className="text-[#555555]">Select any property listing to schedule an in-person or virtual tour.</p>
            </div>
          ) : (
            bookings.map(book => (
              <div
                key={book.id}
                className="p-5 bg-[#121212] rounded-2xl border border-[#1f1f1f] flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4"
              >
                <div className="flex items-start gap-3 min-w-0">
                  <img
                    src={book.propertyImage}
                    alt={book.propertyTitle}
                    className="w-16 h-16 rounded-xl object-cover shrink-0 border border-[#222222]"
                  />
                  <div className="min-w-0">
                    <div className="flex items-center gap-2">
                      <span className={`px-2 py-0.5 rounded-full text-[10px] font-extrabold uppercase ${
                        book.status === 'confirmed' ? 'bg-[#1a2818] text-emerald-400 border border-emerald-500/30' : 'bg-[#2a1818] text-rose-400 border border-rose-500/30'
                      }`}>
                        {book.status}
                      </span>
                      <span className="text-xs font-bold text-[#d4af37] flex items-center gap-1">
                        {book.tourType === 'in_person' ? <MapPin className="w-3 h-3" /> : <Video className="w-3 h-3" />}
                        {book.tourType === 'in_person' ? 'In-Person Tour' : 'Virtual Video Tour'}
                      </span>
                    </div>

                    <h4 className="text-sm font-serif font-bold text-[#e0e0e0] truncate mt-1">
                      {book.propertyTitle}
                    </h4>

                    <div className="flex flex-wrap items-center gap-x-3 gap-y-1 text-xs text-[#888888] mt-1">
                      <span className="flex items-center gap-1 font-semibold text-[#e0e0e0]">
                        <CalendarIcon className="w-3.5 h-3.5 text-[#d4af37]" />
                        {book.date} at {book.timeSlot}
                      </span>
                      <span>• Agent: {book.agentName}</span>
                    </div>
                  </div>
                </div>

                <div className="flex items-center gap-2 shrink-0 self-end sm:self-center">
                  <button
                    onClick={() => exportToCalendar(book.propertyTitle, book.date, book.timeSlot)}
                    className="p-2 rounded-xl bg-[#1a1a1a] border border-[#262626] text-[#e0e0e0] text-xs font-bold flex items-center gap-1 hover:border-[#d4af37] hover:text-[#d4af37]"
                  >
                    <Download className="w-3.5 h-3.5" />
                    <span>iCal / Google</span>
                  </button>

                  {book.status === 'confirmed' && (
                    <button
                      onClick={() => cancelBooking(book.id)}
                      className="p-2 rounded-xl bg-[#2a1818] border border-rose-500/30 text-rose-400 text-xs font-bold hover:bg-[#381f1f]"
                    >
                      Cancel
                    </button>
                  )}
                </div>
              </div>
            ))
          )}
        </div>

      </div>
    </div>
  );
};
