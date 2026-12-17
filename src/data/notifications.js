// Mock notifications (user + admin)

export const userNotifications = [
  { id: 'n1', type: 'video', title: 'नई video released', body: '"Exam Preparation Strategy 2027" अब available है।', time: '10 min ago', unread: true },
  { id: 'n2', type: 'membership', title: 'Membership active', body: 'आपका Gold Membership अगले 30 दिनों के लिए active है।', time: '2 hrs ago', unread: true },
  { id: 'n3', type: 'payment', title: 'Payment successful', body: '₹499 का payment सफलतापूर्वक पूरा हुआ (TXN-10458)।', time: 'Yesterday', unread: false },
  { id: 'n4', type: 'chat', title: 'नया message', body: 'RK team ने आपको chat में reply भेजा है।', time: 'Yesterday', unread: false },
  { id: 'n5', type: 'live', title: 'Live session announcement', body: 'इस रविवार 8 PM पर exclusive live session।', time: '2 days ago', unread: false },
  { id: 'n6', type: 'video', title: 'Seva Mission update', body: 'नई social work drive की highlights release हुईं।', time: '4 days ago', unread: false },
]

export const adminNotifications = [
  { id: 'a1', type: 'user', title: 'नए 842 users इस महीने जुड़े', body: 'Registration growth पिछले महीने से 12% ज़्यादा।', time: '1 hr ago', unread: true },
  { id: 'a2', type: 'payment', title: 'Payment failed spike', body: 'पिछले 24 घंटों में 6 failed transactions।', time: '3 hrs ago', unread: true },
  { id: 'a3', type: 'content', title: 'Video processing complete', body: '"Seva Mission" HD upload process हो गई।', time: 'Yesterday', unread: false },
  { id: 'a4', type: 'chat', title: 'Chat queue pending', body: '3 member chats का reply pending है।', time: 'Yesterday', unread: false },
]

export default userNotifications
