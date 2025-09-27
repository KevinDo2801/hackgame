import React, { useState, useEffect, useRef, useCallback } from 'react';
import { useAuth } from '../../contexts/AuthContext';
import { Participant, Task, Message, TaskFilter } from '../../types/StudyRoom';
import styles from './StudyRoom.module.css';

const StudyRoom: React.FC = () => {
  const { user } = useAuth();
  const [currentFilter, setCurrentFilter] = useState<TaskFilter>('all');
  const [newMessage, setNewMessage] = useState('');
  const [tasks, setTasks] = useState<Task[]>([
    {
      id: 1,
      title: "Two Sum",
      description: "Find two numbers that add up to target",
      status: "completed",
      leetcodeUrl: "https://leetcode.com/problems/two-sum/"
    },
    {
      id: 2,
      title: "Climbing Stairs",
      description: "Find ways to climb n steps",
      status: "completed",
      leetcodeUrl: "https://leetcode.com/problems/climbing-stairs/"
    },
    {
      id: 3,
      title: "House Robber",
      description: "Maximize money without robbing adjacent houses",
      status: "in-progress",
      leetcodeUrl: "https://leetcode.com/problems/house-robber/"
    },
    {
      id: 4,
      title: "Coin Change",
      description: "Minimum coins needed to make amount",
      status: "locked",
      leetcodeUrl: "https://leetcode.com/problems/coin-change/"
    },
    {
      id: 5,
      title: "Longest Increasing Subsequence",
      description: "Find longest strictly increasing subsequence",
      status: "locked",
      leetcodeUrl: "https://leetcode.com/problems/longest-increasing-subsequence/"
    }
  ]);

  const [participants] = useState<Participant[]>([
    { id: '1', name: "John Smith", avatar: "JS", status: "online" },
    { id: '2', name: "Emma Miller", avatar: "EM", status: "online" },
    { id: '3', name: "Alex Chen", avatar: "AC", status: "away" },
    { id: '4', name: "Sarah Lee", avatar: "SL", status: "online" }
  ]);

  const [messages, setMessages] = useState<Message[]>([
    {
      id: '1',
      sender: "John Smith",
      avatar: "JS",
      text: "Just finished the Two Sum problem! The hash map approach is really clean.",
      timestamp: new Date(Date.now() - 45 * 60 * 1000) // 45 minutes ago
    },
    {
      id: '2',
      sender: "Emma Miller",
      avatar: "EM",
      text: "Nice! I'm working on Climbing Stairs now. The Fibonacci pattern is so elegant.",
      timestamp: new Date(Date.now() - 42 * 60 * 1000) // 42 minutes ago
    },
    {
      id: '3',
      sender: "Sarah Lee",
      avatar: "SL",
      text: "Anyone stuck on House Robber? I'm trying to figure out the DP relation.",
      timestamp: new Date(Date.now() - 38 * 60 * 1000) // 38 minutes ago
    },
    {
      id: '4',
      sender: "Alex Chen",
      avatar: "AC",
      text: "Think about it as: rob current house + max from 2 houses ago, or don't rob current house + max from previous house.",
      timestamp: new Date(Date.now() - 35 * 60 * 1000) // 35 minutes ago
    }
  ]);

  const chatMessagesRef = useRef<HTMLDivElement>(null);
  const chatInputRef = useRef<HTMLInputElement>(null);

  // Auto-scroll chat to bottom
  const scrollChatToBottom = useCallback(() => {
    if (chatMessagesRef.current) {
      chatMessagesRef.current.scrollTop = chatMessagesRef.current.scrollHeight;
    }
  }, []);

  // Scroll to bottom when messages change
  useEffect(() => {
    scrollChatToBottom();
  }, [messages, scrollChatToBottom]);

  // Focus chat input when component mounts
  useEffect(() => {
    if (chatInputRef.current) {
      chatInputRef.current.focus();
    }
  }, []);

  const getCurrentTime = () => {
    return new Date().toLocaleTimeString('en-US', {
      hour: 'numeric',
      minute: '2-digit',
      hour12: true
    });
  };

  const getUserDisplayName = () => {
    if (user?.user_metadata?.full_name) {
      return user.user_metadata.full_name;
    }
    return user?.email?.split('@')[0] || 'You';
  };

  const getUserAvatar = () => {
    const name = getUserDisplayName();
    return name.split(' ').map((n: string) => n[0]).join('').toUpperCase().slice(0, 2);
  };

  const handleSendMessage = () => {
    if (!newMessage.trim()) return;

    const message: Message = {
      id: Date.now().toString(),
      sender: getUserDisplayName(),
      avatar: getUserAvatar(),
      text: newMessage.trim(),
      timestamp: new Date()
    };

    setMessages(prev => [...prev, message]);
    setNewMessage('');

    // Simulate response after a delay
    setTimeout(() => {
      const responses = [
        { sender: "John Smith", avatar: "JS", text: "Great point! I had the same thought." },
        { sender: "Emma Miller", avatar: "EM", text: "That's a helpful approach!" },
        { sender: "Sarah Lee", avatar: "SL", text: "Thanks for sharing that!" },
        { sender: "Alex Chen", avatar: "AC", text: "I'll try that solution." }
      ];
      
      const randomResponse = responses[Math.floor(Math.random() * responses.length)];
      const responseMessage: Message = {
        id: (Date.now() + 1).toString(),
        sender: randomResponse.sender,
        avatar: randomResponse.avatar,
        text: randomResponse.text,
        timestamp: new Date()
      };
      
      setMessages(prev => [...prev, responseMessage]);
    }, 1000 + Math.random() * 2000);
  };

  const handleKeyPress = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === 'Enter') {
      handleSendMessage();
    }
  };

  const markTaskAsDone = (taskId: number) => {
    setTasks(prev => prev.map(task => {
      if (task.id === taskId) {
        return { ...task, status: 'completed' as const };
      }
      return task;
    }));

    // Unlock next task
    const nextTaskId = taskId + 1;
    setTasks(prev => prev.map(task => {
      if (task.id === nextTaskId && task.status === 'locked') {
        return { ...task, status: 'in-progress' as const };
      }
      return task;
    }));

    // Add completion message to chat
    const completionMessage: Message = {
      id: Date.now().toString(),
      sender: "System",
      avatar: "⚡",
      text: `Task ${taskId} completed! Great job!`,
      timestamp: new Date()
    };
    setMessages(prev => [...prev, completionMessage]);

    // Add unlock message if next task exists
    if (tasks.find(t => t.id === nextTaskId)) {
      setTimeout(() => {
        const unlockMessage: Message = {
          id: (Date.now() + 1).toString(),
          sender: "System",
          avatar: "🔓",
          text: `Task ${nextTaskId} is now unlocked!`,
          timestamp: new Date()
        };
        setMessages(prev => [...prev, unlockMessage]);
      }, 500);
    }
  };

  const filteredTasks = tasks.filter(task => {
    switch (currentFilter) {
      case 'completed':
        return task.status === 'completed';
      case 'in-progress':
        return task.status === 'in-progress';
      default:
        return true;
    }
  });

  const completedTasks = tasks.filter(task => task.status === 'completed').length;
  const totalTasks = tasks.length;
  const progressPercentage = (completedTasks / totalTasks) * 100;

  const onlineParticipants = participants.filter(p => p.status === 'online').length;

  const formatMessageTime = (timestamp: Date) => {
    return timestamp.toLocaleTimeString('en-US', {
      hour: 'numeric',
      minute: '2-digit',
      hour12: true
    });
  };

  const getTaskStatusText = (status: string) => {
    switch (status) {
      case 'completed':
        return '✅ Done';
      case 'in-progress':
        return '⏳ In Progress';
      case 'locked':
        return '🔒 Locked';
      default:
        return status;
    }
  };

  const getLeetCodeSlug = (title: string) => {
    return title.toLowerCase().replace(/\s+/g, '-').replace(/[^a-z0-9-]/g, '');
  };

  return (
    <div className={styles.roomLayout}>
      <div className={styles.roomContainer}>
        {/* Sidebar (20%) */}
        <aside className={styles.sidebar}>
          <div className={styles.roomInfo}>
            <h2 className={styles.roomTopic}>Dynamic Programming - LeetCode</h2>
            <div className={styles.roomStats}>
              <span className={styles.roomId}>Room #DP2024</span>
              <span className={styles.roomTime}>Active 2h 15m</span>
            </div>
          </div>

          <div className={styles.participantsSection}>
            <h3 className={styles.sectionTitle}>Participants ({participants.length})</h3>
            <div className={styles.participantsList}>
              {participants.map((participant) => (
                <div key={participant.id} className={styles.participant}>
                  <div className={styles.participantAvatar}>
                    {participant.avatar}
                  </div>
                  <div className={styles.participantInfo}>
                    <span className={styles.participantName}>{participant.name}</span>
                    <span className={`${styles.participantStatus} ${styles[participant.status]}`}>
                      ● {participant.status.charAt(0).toUpperCase() + participant.status.slice(1)}
                    </span>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className={styles.progressSection}>
            <h3 className={styles.sectionTitle}>Overall Progress</h3>
            <div className={styles.progressBar}>
              <div 
                className={styles.progressFill} 
                style={{ width: `${progressPercentage}%` }}
              ></div>
            </div>
            <div className={styles.progressText}>
              {completedTasks}/{totalTasks} tasks completed
            </div>
          </div>
        </aside>

        {/* Main Content (60%) */}
        <main className={styles.mainContent}>
          <div className={styles.contentHeader}>
            <h1 className={styles.contentTitle}>Task List</h1>
            <div className={styles.filterButtons}>
              <button 
                className={`${styles.filterBtn} ${currentFilter === 'all' ? styles.active : ''}`}
                onClick={() => setCurrentFilter('all')}
              >
                All
              </button>
              <button 
                className={`${styles.filterBtn} ${currentFilter === 'in-progress' ? styles.active : ''}`}
                onClick={() => setCurrentFilter('in-progress')}
              >
                In Progress
              </button>
              <button 
                className={`${styles.filterBtn} ${currentFilter === 'completed' ? styles.active : ''}`}
                onClick={() => setCurrentFilter('completed')}
              >
                Completed
              </button>
            </div>
          </div>

          <div className={styles.tasksContainer}>
            {filteredTasks.map((task) => (
              <div key={task.id} className={`${styles.taskCard} ${styles[task.status]}`}>
                <div className={styles.taskHeader}>
                  <div className={styles.taskNumber}>{task.id}</div>
                  <div className={styles.taskInfo}>
                    <h3 className={styles.taskTitle}>{task.title}</h3>
                    <p className={styles.taskDescription}>{task.description}</p>
                  </div>
                  <div className={`${styles.taskStatus} ${styles[task.status]}`}>
                    {getTaskStatusText(task.status)}
                  </div>
                </div>
                <div className={styles.taskActions}>
                  {task.status === 'in-progress' && (
                    <button 
                      className={styles.markDoneBtn}
                      onClick={() => markTaskAsDone(task.id)}
                    >
                      Mark as Done
                    </button>
                  )}
                  {task.status !== 'locked' && task.leetcodeUrl && (
                    <a 
                      href={task.leetcodeUrl} 
                      target="_blank" 
                      rel="noopener noreferrer"
                      className={styles.taskLink}
                    >
                      View on LeetCode →
                    </a>
                  )}
                  {task.status === 'locked' && (
                    <span className={styles.lockedText}>
                      Complete previous task to unlock
                    </span>
                  )}
                </div>
              </div>
            ))}
          </div>
        </main>

        {/* Chat Panel (20%) */}
        <aside className={styles.chatPanel}>
          <div className={styles.chatHeader}>
            <h3 className={styles.chatTitle}>Chat</h3>
            <div className={styles.onlineIndicator}>
              <span className={styles.indicatorDot}></span>
              {onlineParticipants} online
            </div>
          </div>

          <div className={styles.chatMessages} ref={chatMessagesRef}>
            {messages.map((message) => (
              <div key={message.id} className={styles.message}>
                <div className={styles.messageAvatar}>
                  {message.avatar}
                </div>
                <div className={styles.messageContent}>
                  <div className={styles.messageHeader}>
                    <span className={styles.messageSender}>{message.sender}</span>
                    <span className={styles.messageTime}>
                      {formatMessageTime(message.timestamp)}
                    </span>
                  </div>
                  <p className={styles.messageText}>{message.text}</p>
                </div>
              </div>
            ))}
          </div>

          <div className={styles.chatInputContainer}>
            <div className={styles.chatInputGroup}>
              <input 
                ref={chatInputRef}
                type="text" 
                className={styles.chatInput} 
                placeholder="Type a message..."
                value={newMessage}
                onChange={(e) => setNewMessage(e.target.value)}
                onKeyPress={handleKeyPress}
              />
              <button 
                className={styles.chatSendBtn}
                onClick={handleSendMessage}
                disabled={!newMessage.trim()}
              >
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                  <path d="M22 2L11 13M22 2L15 22L11 13M22 2L2 9L11 13" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                </svg>
              </button>
            </div>
          </div>
        </aside>
      </div>
    </div>
  );
};

export default StudyRoom;
