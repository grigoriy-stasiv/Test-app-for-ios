import React, { useState, useEffect } from 'react';

interface IncomeItem {
  id: string;
  title: string;
  amount: number;
  category: string;
  date: string; 
  daysWorked: number;
  startDate?: string;
}

export default function App() {
  const [incomes, setIncomes] = useState<IncomeItem[]>(() => {
    const saved = localStorage.getItem('user_incomes');
    return saved ? JSON.parse(saved) : [];
  });

  const [title, setTitle] = useState<string>('');
  const [amount, setAmount] = useState<string>('');
  const [category, setCategory] = useState<string>('💼 Зарплата');
  const [date, setDate] = useState<string>(() => {
    return new Date().toISOString().split('T')[0];
  });
  const [startDate, setStartDate] = useState<string>('');
const [daysWorked, setDaysWorked] = useState<string>('');
const [editingId, setEditingId] = useState<string | null>(null);
const [isExpanded, setIsExpanded] = useState<boolean>(false);

  
  useEffect(() => {
    localStorage.setItem('user_incomes', JSON.stringify(incomes));
  }, [incomes]);

  const handleAddIncome = (e: React.FormEvent) => {
    e.preventDefault();
    
    const parsedAmount = parseFloat(amount);
    if (!title.trim() || isNaN(parsedAmount) || parsedAmount <= 0 || !date) return;
const parsedDays = parseInt(daysWorked) || 0;
    const newItem: IncomeItem = {
      id: Date.now().toString(),
      title: title.trim(),
      amount: parsedAmount,
      category: category,
      date: date,
      daysWorked: parsedDays,
    };


  let updatedList: IncomeItem[];
  
  if (editingId) {
    updatedList = incomes.map(item => {
      if (item.id === editingId) {
        return {
          ...item,
          title: title.trim(),
          amount: parsedAmount,
          category: category,
          date: date,
          startDate: startDate,
          daysWorked: parsedDays
        };
      }
      return item;
    });
    setEditingId(null); 
  } else {
    
    updatedList = [newItem, ...incomes];
  }

   updatedList.sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime());

  setIncomes(updatedList);
  setTitle('');
  setAmount('');
  setStartDate('');
  setDaysWorked('');
  setDate(new Date().toISOString().split('T')[0]);


    setIncomes(updatedList);
    setTitle('');
    setAmount('');
    setDaysWorked('');
    setDate(new Date().toISOString().split('T')[0]);
  };

  const handleDelete = (id: string) => {
    setIncomes(incomes.filter(item => item.id !== id));
  };
const handleEdit = (item: IncomeItem) => {
  setEditingId(item.id);
  setTitle(item.title);
  setAmount(item.amount.toString());
  setCategory(item.category);
  setDate(item.date);
  setStartDate(item.startDate || '');
  setDaysWorked(item.daysWorked ? item.daysWorked.toString() : '');
  window.scrollTo({ top: 0, behavior: 'smooth' });
};
  const handleCancelEdit = () => {
  setEditingId(null);
  setTitle('');
  setAmount('');
  setStartDate('');
  setDaysWorked('');
  setDate(new Date().toISOString().split('T')[0]);
};

  const formatDateDisplay = (dateString: string) => {
    try {
      const [year, month, day] = dateString.split('-');
      return `${day}.${month}.${year}`;
    } catch {
      return dateString;
    }
  };

  const totalIncome = incomes.reduce((sum, item) => sum + item.amount, 0);
  const averageIncome = incomes.length > 0 ? totalIncome / incomes.length : 0;

  return (
    <div style={styles.appContainer}>
      <header style={styles.header}>
        <h1 style={styles.title}>Мої Доходи 📈</h1>
      </header>

      <main style={styles.main}>
        {}
        <div style={styles.statsContainer}>
          <div style={styles.statBox}>
            <span style={styles.statLabel}>Загальний дохід</span>
            <span style={styles.statValue}>{totalIncome.toLocaleString('uk-UA')} ₴</span>
          </div>
          <div style={styles.statBox}>
            <span style={styles.statLabel}>Середній дохід</span>
            <span style={{...styles.statValue, color: '#007AFF'}}>{Math.round(averageIncome).toLocaleString('uk-UA')} ₴</span>

          </div>
        </div>

        {}
        <form onSubmit={handleAddIncome} style={styles.form}>
          <h3 style={styles.sectionTitle}>Додати нове надходження</h3>
          
          <div style={styles.inputGroup}>
            <input 
              type="text" 
              placeholder="Назва (напр., Проєкт вебсайт, Аванс)" 
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              style={styles.input}
              required
            />
          </div>

          <div style={styles.row}>
            <input 
              type="number" 
              placeholder="Сума (₴)" 
              value={amount}
              onChange={(e) => setAmount(e.target.value)}
              style={{...styles.input, flex: 1}}
              required
            />
            <select 
              value={category} 
              onChange={(e) => setCategory(e.target.value)}
              style={{ ...styles.select, flex: 1.4 }}
            >
              <option value="💼 Зарплата">💼 Зарплата</option>
              <option value="💻 Ліс">💻 Ліс</option>
              <option value="💻 Інше">💻 Інше</option>
              
              
            </select>
          </div>
<div style={{ display: 'flex', gap: '12px', marginBottom: '15px' }}>
  <div style={{ flex: '1 1 140px' }}>
    <label style={{ display: 'block', fontSize: '12px', color: '#666', marginBottom: '4px' }}>Дата початку проєкту:</label>
    <input 
      type="date" 
      value={startDate} 
      onChange={(e) => setStartDate(e.target.value)} 
      style={styles.input}
      required
    />
  </div>
  <div style={{ flex: 0.7 }}>
    <label style={{ display: 'block', fontSize: '12px', color: '#666', marginBottom: '4px' }}>Скільки днів працював:</label>
    <input 
      type="number" 
      min="1"
      placeholder="Наприклад: 5"
      value={daysWorked} 
      onChange={(e) => setDaysWorked(e.target.value)} 
      style={styles.input}
      />
  </div>
</div>

          {}
          <div style={styles.inputGroup}>
            <label style={styles.dateLabel}>Дата отримання доходу:</label>
            <input 
              type="date" 
              value={date}
              onChange={(e) => setDate(e.target.value)}
              style={styles.input}
              required
            />
          </div>

         <div style={{ display: 'flex', gap: '10px' }}>
  <button type="submit" style={{ ...styles.button, flex: 1 }}>
    {editingId ? 'Зберегти зміни' : 'Внести дохід'}
  </button>
  
  {editingId && (
    <button 
      type="button" 
      onClick={handleCancelEdit} 
      style={{ 
        ...styles.button, 
        backgroundColor: '#E5E5EA', 
        color: '#007AFF',
        flex: 1 
      }}
    >
      Скасувати
    </button>
  )}
</div>
        </form>

        {}
        <div style={styles.historyContainer}>
          <h3 style={styles.sectionTitle}>Історія надходжень ({incomes.length})</h3>
          
          {incomes.length === 0 ? (
            <p style={styles.emptyText}>У вас поки немає внесених доходів. Данні надійно зберігаються на вашому iPhone! 🚀</p>
          ) : (
            <div style={styles.list}>
              {(isExpanded ? incomes : incomes.slice(0, 3)).map((item) => (
                <div key={item.id} style={styles.card}>
                  <div style={styles.cardInfo}>
                    <span style={styles.cardTitle}>{item.title}</span>
                    <div style={styles.cardMeta}>
                      <span style={styles.cardTag}>{item.category}</span>
                      <span style={styles.cardDate}>
                     {formatDateDisplay(item.date)}
                     {item.daysWorked !== undefined && item.daysWorked > 0 && ` • відпрацьовано: ${item.daysWorked} дн.`}
                     </span>
                    </div>
                  </div>
                  <div style={styles.cardAction}>
                    <span style={styles.cardAmount}>+{item.amount.toLocaleString('uk-UA')} ₴</span>
                    <button
          onClick={() => handleEdit(item)}
          style={{
          ...styles.deleteBtn, 
          backgroundColor: '#E5E5EA', 
          color: '#007AFF', 
          marginRight: '8px' 
          }}
           >
          ✏️
                   </button>
      <button 
        onClick={() => handleDelete(item.id)} 
        style={styles.deleteBtn}>
      🗑️
      </button>
      </div>
      </div>
      ))}
      </div>
        )}
        </div>
        {incomes.length > 3 && (
  <button
    type="button"
    onClick={() => setIsExpanded(!isExpanded)}
    style={{
      display: 'block',
      width: '100%',
      padding: '12px',
      marginTop: '15px',
      backgroundColor: '#E5E5EA',
      color: '#007AFF',
      border: 'none',
      borderRadius: '10px',
      fontSize: '14px',
      fontWeight: '600',
      textAlign: 'center'
    }}
  >
    {isExpanded ? '▲ Згорнути список' : `▼ Показати більше (${incomes.length - 3})`}
  </button>
)}
      </main>
    </div>
  );
}


const styles: Record<string, React.CSSProperties> = {
  appContainer: { fontFamily: '-apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, Helvetica, Arial, sans-serif', backgroundColor: '#f2f2f7', minHeight: '100vh', color: '#1c1c1e', display: 'flex', flexDirection: 'column' },
  header: { backgroundColor: '#ffffff', padding: '20px 16px 12px 16px', textAlign: 'center', borderBottom: '1px solid #d1d1d6' },
  title: { margin: 0, fontSize: '24px', fontWeight: '700', color: '#1c1c1e' },
  main: { flex: 1, padding: '16px', maxWidth: '500px', width: '100%', margin: '0 auto', boxSizing: 'border-box' },
  statsContainer: { display: 'flex', gap: '12px', marginBottom: '20px' },
  statBox: { flex: 1, backgroundColor: '#ffffff', padding: '16px', borderRadius: '12px', display: 'flex', flexDirection: 'column', gap: '4px', boxShadow: '0 1px 3px rgba(0,0,0,0.05)' },
  statLabel: { fontSize: '13px', color: '#8e8e93', fontWeight: '500', textTransform: 'uppercase' },
  statValue: { fontSize: '22px', fontWeight: '700', color: '#34C759' },
  form: { backgroundColor: '#ffffff', padding: '16px', borderRadius: '12px', display: 'flex', flexDirection: 'column', gap: '12px', boxShadow: '0 1px 3px rgba(0,0,0,0.05)' },
  sectionTitle: { margin: '0 0 4px 0', fontSize: '17px', fontWeight: '600', color: '#1c1c1e' },
  inputGroup: { display: 'flex', flexDirection: 'column', gap: '4px' },
  dateLabel: { fontSize: '12px', color: '#1c1c1e', fontWeight: '500' }, 
  row: { display: 'flex', gap: '8px' },
  input: { 
    padding: '12px', 
    borderRadius: '8px', 
    border: '1px solid #c7c7cc', 
    fontSize: '13px', 
    backgroundColor: '#fafafa', 
    outline: 'none', 
    fontFamily: 'inherit',
    color: '#1c1c1e' 
  },
  select: { 
    padding: '12px', 
    borderRadius: '8px', 
    border: '1px solid #c7c7cc', 
    fontSize: '13px', 
    backgroundColor: '#ffffff', 
    outline: 'none', 
    width: '100%', 
    height: '47px',
    color: '#1c1c1e'
  },
  button: { backgroundColor: '#34C759', color: '#ffffff', padding: '14px', border: 'none', borderRadius: '8px', fontSize: '16px', fontWeight: '600', cursor: 'pointer', marginTop: '4px' },
  historyContainer: { marginTop: '24px' },
  emptyText: { textAlign: 'center', color: '#8e8e93', marginTop: '20px', fontSize: '15px', lineHeight: '1.4' },
  list: { display: 'flex', flexDirection: 'column', gap: '8px', marginTop: '10px' },
  card: { backgroundColor: '#ffffff', padding: '14px', borderRadius: '12px', display: 'flex', justifyContent: 'space-between', alignItems: 'center', boxShadow: '0 1px 2px rgba(0,0,0,0.03)' },
  cardInfo: { display: 'flex', flexDirection: 'column', gap: '6px' },
  cardTitle: { fontSize: '16px', fontWeight: '600' },
  cardMeta: { display: 'flex', gap: '8px', alignItems: 'center' },
  cardTag: { fontSize: '11px', backgroundColor: '#e5e5ea', padding: '3px 8px', borderRadius: '4px', color: '#48484a', fontWeight: '500' },
  cardDate: { fontSize: '12px', color: '#8e8e93', fontWeight: '500' },
  cardAction: { display: 'flex', alignItems: 'center', gap: '12px' },
  cardAmount: { fontSize: '17px', fontWeight: '700', color: '#34C759' },
  deleteBtn: { background: 'none', border: 'none', fontSize: '16px', cursor: 'pointer', padding: '4px' }
};
