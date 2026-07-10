import { useState, useEffect } from 'react';
import FullCalendar from '@fullcalendar/react';
import dayGridPlugin from '@fullcalendar/daygrid';
import interactionPlugin from '@fullcalendar/interaction';
import listPlugin from '@fullcalendar/list';
import idLocale from '@fullcalendar/core/locales/id';
import { Card } from '../components/common/Card';
import { Modal } from '../components/common/Modal';
import { Badge } from '../components/common/Badge';
import { useTransactions } from '../hooks/useTransactions';
import { FullPageLoader } from '../components/common/LoadingSpinner';
import { formatCurrency } from '../utils/formatCurrency';
import { formatDateShort } from '../utils/formatDate';
import { FaCalendarAlt } from 'react-icons/fa';

export const CalendarView = () => {
  const { transactions, loading, fetchTransactions } = useTransactions();
  const [events, setEvents] = useState([]);
  const [selectedEvent, setSelectedEvent] = useState(null);
  const [isModalOpen, setIsModalOpen] = useState(false);

  useEffect(() => {
    // Fetch all transactions for current and surrounding months
    // For simplicity in this demo, we fetch all without month filter
    // In production, you'd want to fetch based on the visible calendar range
    fetchTransactions();
  }, [fetchTransactions]);

  useEffect(() => {
    if (transactions.length > 0) {
      const calendarEvents = transactions.map(t => {
        const isPemasukan = t.jenis === 'Pemasukan';
        return {
          id: t.id,
          title: `${isPemasukan ? '+' : '-'}${formatCurrency(t.nominal, false)}`,
          date: t.tanggal.split('T')[0], // ensure YYYY-MM-DD
          backgroundColor: isPemasukan ? '#10b981' : '#ef4444',
          borderColor: isPemasukan ? '#059669' : '#dc2626',
          extendedProps: { ...t }
        };
      });
      setEvents(calendarEvents);
    }
  }, [transactions]);

  const handleEventClick = (clickInfo) => {
    setSelectedEvent(clickInfo.event.extendedProps);
    setIsModalOpen(true);
  };

  if (loading && transactions.length === 0) {
    return <FullPageLoader />;
  }

  return (
    <div className="space-y-6 animate-fade-in pb-10">
      <div className="flex items-center gap-4">
        <div className="w-12 h-12 rounded-xl bg-gradient-to-tr from-indigo-500 to-purple-500 flex items-center justify-center text-white shadow-lg">
          <FaCalendarAlt className="w-6 h-6" />
        </div>
        <div>
          <h1 className="text-2xl font-bold text-slate-800 dark:text-white">Kalender Transaksi</h1>
          <p className="text-slate-500 dark:text-slate-400">Pantau aktivitas keuangan Anda setiap hari</p>
        </div>
      </div>

      <Card className="p-4 sm:p-6 overflow-x-auto">
        <div className="min-w-[700px]">
          <FullCalendar
            plugins={[dayGridPlugin, interactionPlugin, listPlugin]}
            initialView="dayGridMonth"
            headerToolbar={{
              left: 'prev,next today',
              center: 'title',
              right: 'dayGridMonth,listMonth'
            }}
            locale={idLocale}
            events={events}
            eventClick={handleEventClick}
            height="auto"
            contentHeight={600}
            dayMaxEvents={3}
            eventTimeFormat={{
              hour: '2-digit',
              minute: '2-digit',
              meridiem: false
            }}
            buttonText={{
              today: 'Hari Ini',
              month: 'Bulan',
              list: 'Daftar'
            }}
          />
        </div>
      </Card>

      {/* Event Details Modal */}
      <Modal 
        isOpen={isModalOpen} 
        onClose={() => setIsModalOpen(false)}
        title="Detail Transaksi"
      >
        {selectedEvent && (
          <div className="space-y-4">
            <div className="text-center pb-4 border-b border-slate-100 dark:border-slate-800">
              <p className="text-sm text-slate-500 mb-1">{formatDateShort(selectedEvent.tanggal)}</p>
              <h3 className="text-xl font-bold text-slate-800 dark:text-white mb-2">{selectedEvent.nama}</h3>
              <p className={`text-3xl font-bold ${selectedEvent.jenis === 'Pemasukan' ? 'text-emerald-500' : 'text-red-500'}`}>
                {selectedEvent.jenis === 'Pemasukan' ? '+' : '-'}{formatCurrency(selectedEvent.nominal)}
              </p>
            </div>
            
            <div className="grid grid-cols-2 gap-4 py-2">
              <div>
                <p className="text-xs text-slate-500 mb-1">Kategori</p>
                <Badge variant="gray">{selectedEvent.kategori}</Badge>
              </div>
              <div>
                <p className="text-xs text-slate-500 mb-1">Status</p>
                <Badge variant={selectedEvent.status === 'Lunas' ? 'success' : 'warning'}>
                  {selectedEvent.status}
                </Badge>
              </div>
            </div>
            
            {selectedEvent.catatan && (
              <div>
                <p className="text-xs text-slate-500 mb-1">Catatan</p>
                <p className="text-sm p-3 bg-slate-50 dark:bg-slate-800/50 rounded-lg border border-slate-100 dark:border-slate-700">
                  {selectedEvent.catatan}
                </p>
              </div>
            )}
          </div>
        )}
      </Modal>
    </div>
  );
};
