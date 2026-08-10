import { useEffect, useState } from 'react';
import api from '../api';
import { useNavigate } from 'react-router-dom';

interface EmailNotification {
  id: number;
  type: string;
  subject: string;
  content: string;
  orderId: number | null;
  productId: number | null;
  read: boolean;
  createdAt: string;
}

interface GroupedEmail {
  key: string;
  orderId: number | null;
  productId: number | null;
  productName: string;
  emails: EmailNotification[];
  hasUnread: boolean;
  latestDate: string;
}

const Inbox = () => {
  const [notifications, setNotifications] = useState<EmailNotification[]>([]);
  const [groupedEmails, setGroupedEmails] = useState<GroupedEmail[]>([]);
  const [selectedGroup, setSelectedGroup] = useState<GroupedEmail | null>(null);
  const [loading, setLoading] = useState(true);
  const navigate = useNavigate();

  useEffect(() => {
    fetchNotifications();
  }, []);

  useEffect(() => {
    // Group emails by orderId + productId
    const grouped = new Map<string, GroupedEmail>();

    notifications.forEach(email => {
      // For customer emails (ORDER_CONFIRMATION and STATUS_UPDATE)
      if ((email.type === 'ORDER_CONFIRMATION' || email.type === 'STATUS_UPDATE') && email.orderId && email.productId) {
        const key = `${email.orderId}-${email.productId}`;
        
        if (!grouped.has(key)) {
          // Extract product name from subject
          let productName = 'Produk';
          if (email.type === 'ORDER_CONFIRMATION') {
            const match = email.subject.match(/Pesanan Dikonfirmasi: (.+) dari/);
            productName = match ? match[1] : 'Produk';
          } else if (email.type === 'STATUS_UPDATE') {
            const match = email.subject.match(/(.+) dari .+ - Status:/);
            productName = match ? match[1] : 'Produk';
          }

          grouped.set(key, {
            key,
            orderId: email.orderId,
            productId: email.productId,
            productName,
            emails: [],
            hasUnread: false,
            latestDate: email.createdAt
          });
        }

        const group = grouped.get(key)!;
        group.emails.push(email);
        if (!email.read) group.hasUnread = true;
        if (new Date(email.createdAt) > new Date(group.latestDate)) {
          group.latestDate = email.createdAt;
        }
      } else {
        // For other emails (NEW_ORDER, LOW_STOCK, WEEKLY_REPORT)
        const key = `single-${email.id}`;
        let displayName = email.subject;
        
        // Extract product names from NEW_ORDER email subject
        if (email.type === 'NEW_ORDER') {
          const match = email.subject.match(/Pesanan Baru: (.+) \(Order #\d+\)/);
          if (match) {
            displayName = match[1]; // Display product name(s)
          } else {
            // Old format fallback
            displayName = 'Pesanan Baru';
          }
        }
        
        grouped.set(key, {
          key,
          orderId: email.orderId,
          productId: email.productId,
          productName: displayName,
          emails: [email],
          hasUnread: !email.read,
          latestDate: email.createdAt
        });
      }
    });

    const sortedGroups = Array.from(grouped.values()).sort((a, b) => 
      new Date(b.latestDate).getTime() - new Date(a.latestDate).getTime()
    );

    setGroupedEmails(sortedGroups);
  }, [notifications]);

  const fetchNotifications = async () => {
    try {
      const response = await api.get('/notifications');
      setNotifications(response.data);
    } catch (error) {
      console.error('Failed to fetch notifications', error);
    } finally {
      setLoading(false);
    }
  };

  const handleReadAll = async () => {
    try {
      await api.patch('/notifications/read-all');
      setNotifications(prev => prev.map(n => ({ ...n, read: true })));
      alert('Semua email telah ditandai sebagai sudah dibaca');
    } catch (error) {
      console.error('Failed to mark all as read', error);
      alert('Gagal menandai semua email sebagai sudah dibaca');
    }
  };

  const handleGroupClick = async (group: GroupedEmail) => {
    setSelectedGroup(group);
    
    // Mark all unread emails in the group as read
    for (const email of group.emails) {
      if (!email.read) {
        try {
          await api.patch(`/notifications/${email.id}/read`);
          setNotifications(prev => 
            prev.map(n => n.id === email.id ? { ...n, read: true } : n)
          );
        } catch (error) {
          console.error('Failed to mark as read', error);
        }
      }
    }
  };

  const getTypeColor = (type: string) => {
    switch(type) {
      case 'ORDER_CONFIRMATION': return '#28a745';
      case 'STATUS_UPDATE': return '#007bff';
      case 'NEW_ORDER': return '#ffc107';
      case 'LOW_STOCK': return '#dc3545';
      case 'WEEKLY_REPORT': return '#17a2b8';
      default: return '#6c757d';
    }
  };

  // Function to remove emojis from text
  const removeEmojis = (text: string) => {
    return text.replace(/[\u{1F000}-\u{1F6FF}\u{1F900}-\u{1F9FF}\u{2600}-\u{26FF}\u{2700}-\u{27BF}\u{FE00}-\u{FE0F}\u{1F1E6}-\u{1F1FF}\u{E0020}-\u{E007F}]/gu, '');
  };

  if (loading) return <div style={{ color: 'white', padding: '20px' }}>Loading...</div>;

  return (
    <div style={{ minHeight: '100vh', background: '#0d0d0d', color: 'white', padding: '20px' }}>
      {/* Header */}
      <div style={{ 
        display: 'flex', 
        justifyContent: 'space-between', 
        alignItems: 'center',
        marginBottom: '30px',
        padding: '20px',
        background: '#1a1a1a',
        borderRadius: '10px'
      }}>
        <div>
          <h1 style={{ margin: 0 }}>Inbox Email</h1>
          <p style={{ color: '#aaa', margin: '5px 0 0 0' }}>
            {notifications.filter(n => !n.read).length} email belum dibaca
          </p>
        </div>
        <div style={{ display: 'flex', gap: '10px' }}>
          <button 
            onClick={handleReadAll}
            disabled={notifications.filter(n => !n.read).length === 0}
            style={{
              padding: '10px 20px',
              background: notifications.filter(n => !n.read).length > 0 
                ? 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)' 
                : '#555',
              color: 'white',
              border: 'none',
              borderRadius: '5px',
              cursor: notifications.filter(n => !n.read).length > 0 ? 'pointer' : 'not-allowed',
              fontWeight: 'bold',
              boxShadow: notifications.filter(n => !n.read).length > 0 
                ? '0 4px 6px rgba(102, 126, 234, 0.3)' 
                : 'none',
              opacity: notifications.filter(n => !n.read).length > 0 ? 1 : 0.5
            }}
          >
            ✓ Tandai Semua Sudah Dibaca
          </button>
          <button 
            onClick={() => navigate(-1)}
            style={{
              padding: '10px 20px',
              background: '#333',
              color: 'white',
              border: 'none',
              borderRadius: '5px',
              cursor: 'pointer'
            }}
          >
            ← Kembali
          </button>
        </div>
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: selectedGroup ? '1fr 2fr' : '1fr', gap: '20px' }}>
        {/* Email List */}
        <div style={{ 
          background: '#1a1a1a', 
          borderRadius: '10px', 
          padding: '20px',
          maxHeight: '80vh',
          overflowY: 'auto'
        }}>
          <h3 style={{ marginTop: 0, borderBottom: '1px solid #333', paddingBottom: '10px' }}>
            Semua Email ({groupedEmails.length})
          </h3>
          
          {groupedEmails.length === 0 ? (
            <p style={{ color: '#777', textAlign: 'center', padding: '40px 0' }}>
              Belum ada email
            </p>
          ) : (
            groupedEmails.map(group => (
              <div
                key={group.key}
                onClick={() => handleGroupClick(group)}
                style={{
                  padding: '15px',
                  marginBottom: '10px',
                  background: group.hasUnread ? '#2a2a2a' : '#222',
                  borderRadius: '8px',
                  cursor: 'pointer',
                  border: `2px solid ${selectedGroup?.key === group.key ? '#007bff' : 'transparent'}`,
                  transition: 'all 0.2s',
                  position: 'relative'
                }}
              >
                {group.hasUnread && (
                  <div style={{
                    position: 'absolute',
                    top: '15px',
                    right: '15px',
                    width: '10px',
                    height: '10px',
                    background: '#007bff',
                    borderRadius: '50%'
                  }} />
                )}
                
                <div style={{ display: 'flex', alignItems: 'center', gap: '10px', marginBottom: '5px' }}>
                  <span style={{
                    padding: '3px 8px',
                    background: '#007bff',
                    borderRadius: '4px',
                    fontSize: '11px',
                    fontWeight: 'bold'
                  }}>
                    {group.emails.length} Email
                  </span>
                  {group.orderId && (
                    <span style={{ fontSize: '11px', color: '#999' }}>
                      Order #{group.orderId}
                    </span>
                  )}
                </div>
                
                <h4 style={{ 
                  margin: '5px 0', 
                  fontSize: '14px',
                  fontWeight: group.hasUnread ? 'bold' : 'normal',
                  color: group.hasUnread ? 'white' : '#ccc'
                }}>
                  {removeEmojis(group.productName)}
                </h4>
                
                <p style={{ 
                  fontSize: '12px', 
                  color: '#777', 
                  margin: '5px 0 0 0' 
                }}>
                  {new Date(group.latestDate).toLocaleDateString('id-ID', {
                    day: 'numeric',
                    month: 'short',
                    year: 'numeric',
                    hour: '2-digit',
                    minute: '2-digit'
                  })}
                </p>
              </div>
            ))
          )}
        </div>

        {/* Email Detail */}
        {selectedGroup && (
          <div style={{ 
            background: '#1a1a1a', 
            borderRadius: '10px', 
            padding: '30px',
            maxHeight: '80vh',
            overflowY: 'auto'
          }}>
            <div style={{ marginBottom: '20px', paddingBottom: '20px', borderBottom: '1px solid #333' }}>
              <div style={{ marginBottom: '15px' }}>
                <h2 style={{ margin: 0 }}>{removeEmojis(selectedGroup.productName)}</h2>
                <p style={{ color: '#aaa', fontSize: '14px', margin: '5px 0 0 0' }}>
                  {selectedGroup.emails.length} email terkait produk ini
                </p>
              </div>
              
              {selectedGroup.orderId && (
                <span style={{ fontSize: '14px', color: '#aaa' }}>
                  Order #{selectedGroup.orderId}
                </span>
              )}
            </div>

            {/* Show all emails in this group */}
            <div style={{ display: 'flex', flexDirection: 'column', gap: '15px' }}>
              {selectedGroup.emails
                .sort((a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime())
                .map(email => (
                  <div 
                    key={email.id}
                    style={{ 
                      background: '#222',
                      padding: '20px',
                      borderRadius: '8px',
                      borderLeft: `4px solid ${getTypeColor(email.type)}`
                    }}
                  >
                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'start', marginBottom: '10px' }}>
                      <span style={{
                        padding: '4px 10px',
                        background: getTypeColor(email.type),
                        borderRadius: '4px',
                        fontSize: '12px',
                        fontWeight: 'bold'
                      }}>
                        {email.type.replace(/_/g, ' ')}
                      </span>
                      <span style={{ fontSize: '12px', color: '#999' }}>
                        {new Date(email.createdAt).toLocaleDateString('id-ID', {
                          day: 'numeric',
                          month: 'short',
                          year: 'numeric',
                          hour: '2-digit',
                          minute: '2-digit'
                        })}
                      </span>
                    </div>
                    
                    <h3 style={{ margin: '10px 0' }}>{removeEmojis(email.subject)}</h3>
                    
                    <div 
                      style={{ lineHeight: '1.6', color: '#ddd' }}
                      dangerouslySetInnerHTML={{ __html: removeEmojis(email.content) }}
                    />
                  </div>
                ))}
            </div>

            {/* Action Buttons */}
            {selectedGroup.orderId && (
              <div style={{ marginTop: '20px', textAlign: 'center' }}>
                <button
                  onClick={() => navigate('/orders')}
                  style={{
                    padding: '12px 30px',
                    background: '#007bff',
                    color: 'white',
                    border: 'none',
                    borderRadius: '5px',
                    cursor: 'pointer',
                    fontSize: '14px',
                    fontWeight: 'bold'
                  }}
                >
                  Lihat Detail Pesanan
                </button>
              </div>
            )}
          </div>
        )}
      </div>
    </div>
  );
};

export default Inbox;
