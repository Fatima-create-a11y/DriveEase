
import { useEffect, useState } from 'react';
import {
  Mail,
  MailOpen,
  Trash2,
  Search,
  Eye,
  Inbox,
  X,
  CheckCircle
} from 'lucide-react';
import './Messages.css';
import AdminSidebar from '../../components/admin/AdminSidebar';
import AdminNavbar from '../../components/admin/AdminNavbar';

const MESSAGES_KEY = 'driveeaseMessages';

function getMessages() {
  try {
    return JSON.parse(localStorage.getItem(MESSAGES_KEY) || '[]');
  } catch {
    return [];
  }
}

function Messages() {
  const [messages, setMessages] = useState(getMessages);
  const [search, setSearch] = useState('');
  const [filter, setFilter] = useState('All');
  const [selectedMessage, setSelectedMessage] = useState(null);

  useEffect(() => {
    localStorage.setItem(MESSAGES_KEY, JSON.stringify(messages));
  }, [messages]);

  const filteredMessages = messages.filter((message) => {
    const matchesSearch =
      `${message.name} ${message.email} ${message.subject} ${message.message}`
        .toLowerCase()
        .includes(search.toLowerCase());

    const matchesFilter =
      filter === 'All' ||
      (filter === 'Unread' && !message.read) ||
      (filter === 'Read' && message.read);

    return matchesSearch && matchesFilter;
  });

  const unreadCount = messages.filter((message) => !message.read).length;

  const openMessage = (message) => {
    const updatedMessages = messages.map((item) =>
      item.id === message.id ? { ...item, read: true } : item
    );

    setMessages(updatedMessages);
    setSelectedMessage({ ...message, read: true });
  };

  const toggleReadStatus = (id) => {
    setMessages((previous) =>
      previous.map((message) =>
        message.id === id
          ? { ...message, read: !message.read }
          : message
      )
    );

    if (selectedMessage?.id === id) {
      setSelectedMessage((previous) => ({
        ...previous,
        read: !previous.read
      }));
    }
  };

  const deleteMessage = (id) => {
    const confirmed = window.confirm(
      'Are you sure you want to delete this message?'
    );

    if (!confirmed) return;

    setMessages((previous) =>
      previous.filter((message) => message.id !== id)
    );

    if (selectedMessage?.id === id) {
      setSelectedMessage(null);
    }
  };

  return (
    <div className="admin-layout">
    <AdminSidebar />

    <main className="admin-main">
      <AdminNavbar />
    <div className="messages-page">
      <div className="messages-header">
        <div>
          <p className="messages-eyebrow">COMMUNICATION CENTER</p>
          <h1>Customer Messages</h1>
          <p className="messages-subtitle">
            Manage and respond to customer enquiries.
          </p>
        </div>

        <div className="messages-count-card">
          <Mail size={22} />
          <div>
            <strong>{messages.length}</strong>
            <span>Total Messages</span>
          </div>
        </div>
      </div>

      <div className="messages-stats">
        <div className="message-stat-card">
          <span>Total Messages</span>
          <strong>{messages.length}</strong>
        </div>

        <div className="message-stat-card">
          <span>Unread Messages</span>
          <strong>{unreadCount}</strong>
        </div>

        <div className="message-stat-card">
          <span>Read Messages</span>
          <strong>{messages.length - unreadCount}</strong>
        </div>
      </div>

      <div className="messages-toolbar">
        <div className="messages-search">
          <Search size={18} />
          <input
            type="text"
            placeholder="Search by name, email or subject..."
            value={search}
            onChange={(event) => setSearch(event.target.value)}
          />
        </div>

        <select
          value={filter}
          onChange={(event) => setFilter(event.target.value)}
        >
          <option value="All">All Messages</option>
          <option value="Unread">Unread</option>
          <option value="Read">Read</option>
        </select>
      </div>

      <div className="messages-table-card">
        <div className="messages-table-heading">
          <div>
            <h2>Inbox</h2>
            <p>Customer enquiries and contact form submissions</p>
          </div>
          <span>{filteredMessages.length} messages</span>
        </div>

        {filteredMessages.length === 0 ? (
          <div className="messages-empty">
            <Inbox size={42} />
            <h3>No messages found</h3>
            <p>
              Customer enquiries will appear here when submitted through
              the Contact Us form.
            </p>
          </div>
        ) : (
          <div className="messages-list">
            {filteredMessages.map((message) => (
              <div
                className={`message-row ${!message.read ? 'unread' : ''}`}
                key={message.id}
              >
                <div className="message-sender-icon">
                  {message.name?.charAt(0)?.toUpperCase() || 'C'}
                </div>

                <div className="message-main">
                  <strong>{message.name}</strong>
                  <span>{message.email}</span>
                  <p>{message.subject}</p>
                  <small>
                    {message.date
                      ? new Date(message.date).toLocaleString()
                      : 'Date unavailable'}
                  </small>
                </div>

                {!message.read && (
                  <span className="unread-label">New</span>
                )}

                <div className="message-actions">
                  <button
                    title="View message"
                    onClick={() => openMessage(message)}
                  >
                    <Eye size={17} />
                  </button>

                  <button
                    title={message.read ? 'Mark unread' : 'Mark read'}
                    onClick={() => toggleReadStatus(message.id)}
                  >
                    {message.read ? (
                      <Mail size={17} />
                    ) : (
                      <MailOpen size={17} />
                    )}
                  </button>

                  <button
                    className="delete-message"
                    title="Delete message"
                    onClick={() => deleteMessage(message.id)}
                  >
                    <Trash2 size={17} />
                  </button>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>

      {selectedMessage && (
        <div
          className="message-modal-overlay"
          onClick={() => setSelectedMessage(null)}
        >
          <div
            className="message-modal"
            onClick={(event) => event.stopPropagation()}
          >
            <div className="message-modal-header">
              <div>
                <p>MESSAGE DETAILS</p>
                <h2>Customer Enquiry</h2>
              </div>

              <button onClick={() => setSelectedMessage(null)}>
                <X size={21} />
              </button>
            </div>

            <div className="message-detail">
              <span>From</span>
              <strong>{selectedMessage.name}</strong>
              <p>{selectedMessage.email}</p>
            </div>

            <div className="message-detail">
              <span>Subject</span>
              <strong>{selectedMessage.subject}</strong>
            </div>

            <div className="message-detail">
              <span>Message</span>
              <p className="full-message">
                {selectedMessage.message}
              </p>
            </div>

            <div className="message-modal-footer">
              <span>
                <CheckCircle size={15} />
                {selectedMessage.read ? 'Read' : 'Unread'}
              </span>

              <button
                onClick={() => deleteMessage(selectedMessage.id)}
              >
                <Trash2 size={16} /> Delete Message
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
    </main>
    </div>
  );
}

export default Messages;
