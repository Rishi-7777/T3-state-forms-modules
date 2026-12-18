// T3: Implement state management with forms, validation and dynamic data
// Exact lines extracted from App_3.js (429 lines)

/* L0172 */   if (!value) return 0;
/* L0173 */ 
/* L0174 */   if (typeof value.toMillis === 'function') return value.toMillis();
/* L0175 */ 
/* L0176 */   if (typeof value.toDate === 'function') {
/* L0177 */     return value.toDate().getTime();
/* L0178 */   }
/* L0179 */ 
/* L0180 */   if (value instanceof Date) return value.getTime();
/* L0181 */ 
/* L0182 */   if (typeof value.seconds === 'number') return value.seconds * 1000;
/* L0183 */ 
/* L0184 */   if (typeof value === 'string') {
/* L0185 */     const timestamp = Date.parse(value);
/* L0186 */     return Number.isNaN(timestamp) ? 0 : timestamp;
/* L0187 */   }
/* L0188 */ 
/* L0189 */   return 0;
/* L0190 */ };
/* L0191 */ 
/* L0192 */ // ========================================
/* L0193 */ // MAIN APP
/* L0194 */ // ========================================
/* L0195 */ 
/* L0196 */ export default function App() {
/* L0197 */ 
/* L0198 */   // NAVIGATION
/* L0199 */ 
/* L0200 */   const [screen, setScreen] = useState('welcome');
/* L0201 */   const [tab, setTab] = useState('Home');
/* L0202 */   const [adminTab, setAdminTab] = useState('Overview');
/* L0203 */ 
/* L0204 */   // AUTHENTICATION
/* L0205 */ 
/* L0206 */   const [name, setName] = useState('');
/* L0207 */   const [email, setEmail] = useState('');
/* L0208 */   const [password, setPassword] = useState('');
/* L0209 */   const [showPassword, setShowPassword] = useState(false);
/* L0210 */   const [loading, setLoading] = useState(false);
/* L0211 */   const [message, setMessage] = useState('');
/* L0212 */ 
/* L0213 */   // STUDENT
/* L0214 */ 
/* L0215 */   const [studentName, setStudentName] = useState('Student');
/* L0216 */   const [studentProfile, setStudentProfile] = useState(null);
/* L0217 */ 
/* L0218 */   // TASKS
/* L0219 */ 
/* L0220 */   const [tasks, setTasks] = useState([]);
/* L0221 */   const [allTasks, setAllTasks] = useState([]);
/* L0649 */ // REST API - REAL TECHNOLOGY NEWS
/* L0650 */ // HACKER NEWS API
/* L0651 */ // ========================================
/* L0652 */ 
/* L0653 */ 
/* L0654 */ 
/* L0718 */ 
/* L0719 */     if (screen === 'forgot') {
/* L0720 */       try {
/* L0721 */         setLoading(true);
/* L0722 */ 
/* L0723 */         await sendPasswordResetEmail(auth, cleanEmail);
/* L0724 */ 
/* L0725 */         setMessage('Password reset email sent!');
/* L0726 */ 
/* L0727 */       } catch (error) {
/* L0728 */         setMessage(getError(error));
/* L0729 */ 
/* L0730 */       } finally {
/* L0731 */         setLoading(false);
/* L0732 */       }
/* L0733 */ 
/* L0734 */       return;
/* L0735 */     }
/* L0736 */ 
/* L0737 */     if (screen === 'register' && !name.trim()) {
/* L0738 */       setMessage('Enter your full name.');
/* L0739 */       return;
/* L0740 */     }
/* L0741 */ 
/* L0742 */     if (password.length < 6) {
/* L0743 */       setMessage('Password must contain at least 6 characters.');
/* L0744 */       return;
/* L0745 */     }
/* L0746 */ 
/* L0747 */     try {
/* L0748 */       setLoading(true);
/* L0749 */       setMessage('');
/* L0750 */ 
/* L0751 */       if (screen === 'register') {
/* L0752 */         const credential =
/* L0753 */           await createUserWithEmailAndPassword(
/* L0754 */             auth,
/* L0755 */             cleanEmail,
/* L0756 */             password
/* L0757 */           );
/* L0758 */ 
/* L0759 */         await updateProfile(credential.user, {
/* L0760 */           displayName: name.trim(),
/* L0761 */         });
/* L0762 */ 
/* L0763 */         await setDoc(
/* L0764 */           doc(db, 'students', credential.user.uid),
/* L0765 */           {
/* L0766 */             uid: credential.user.uid,
/* L0767 */             name: name.trim(),
/* L0768 */             email: cleanEmail,
/* L0769 */             role: 'student',
/* L0770 */             createdAt: serverTimestamp(),
/* L0771 */           }
/* L0772 */         );
/* L0773 */ 
/* L0774 */       } else {
/* L0775 */         await signInWithEmailAndPassword(
/* L0776 */           auth,
/* L0777 */           cleanEmail,
/* L0778 */           password
/* L0779 */         );
/* L0780 */       }
/* L0781 */ 
/* L0782 */       setPassword('');
/* L0783 */       setName('');
/* L0784 */       setEmail('');
/* L0785 */ 
/* L0786 */       setTab('Home');
/* L0787 */       setAdminTab('Overview');
/* L0788 */ 
/* L0789 */     } catch (error) {
/* L0790 */       setMessage(getError(error));
/* L0791 */ 
/* L0792 */     } finally {
/* L0793 */       setLoading(false);
/* L0794 */     }
/* L0795 */   };
/* L0796 */ 
/* L0797 */   // ========================================
/* L0798 */   // TASK FORM RESET
/* L0799 */   // ========================================
/* L0800 */ 
/* L0801 */   const resetTaskForm = () => {
/* L0802 */     setTaskTitle('');
/* L0803 */     setTaskDate('');
/* L0804 */     setTaskPriority('Medium');
/* L0805 */ 
/* L0806 */     setEditingTaskId(null);
/* L0807 */     setShowTaskForm(false);
/* L0808 */ 
/* L0809 */     setAssignmentMode('single');
/* L0810 */     setSelectedInternId('');
/* L0811 */   };
/* L0812 */ 
/* L0813 */   // ========================================
/* L0814 */   // ADMIN CREATE / EDIT TASK
/* L0815 */   // ========================================
/* L0816 */ 
/* L0817 */   const saveTask = async () => {
/* L0818 */     const user = auth.currentUser;
/* L0819 */ 
/* L0820 */     if (!user || studentProfile?.role !== 'admin') {
/* L0821 */       Alert.alert('Access Denied', 'Only administrators can assign tasks.');
/* L0822 */       return;
/* L0823 */     }
/* L0824 */ 
/* L0825 */     if (!taskTitle.trim() || !taskDate.trim()) {
/* L0826 */       Alert.alert(
/* L0827 */         'Missing Details',
/* L0828 */         'Enter the task title and due date.'
/* L0829 */       );
/* L0830 */       return;
/* L0831 */     }
/* L0832 */ 
/* L0833 */     if (!/^\d{4}-\d{2}-\d{2}$/.test(taskDate.trim())) {
/* L0834 */       Alert.alert(
/* L0835 */         'Invalid Date',
/* L0836 */         'Please use YYYY-MM-DD format.'
/* L0837 */       );
/* L0838 */       return;
/* L0839 */     }
/* L0840 */ 
/* L0841 */     const interns = allInterns.filter(
/* L0842 */       intern => intern.role !== 'admin' && (intern.uid || intern.id)
/* L0843 */     );
/* L0844 */ 
/* L0845 */     if (editingTaskId) {
/* L0846 */       try {
/* L0847 */         await updateDoc(
/* L0848 */           doc(db, 'tasks', editingTaskId),
/* L0849 */           {
/* L0850 */             title: taskTitle.trim(),
/* L0851 */             dueDate: taskDate.trim(),
/* L0852 */             priority: taskPriority,
/* L0853 */             updatedAt: serverTimestamp(),
/* L0854 */           }
/* L0855 */         );
/* L0856 */ 
/* L0857 */         resetTaskForm();
/* L0858 */ 
/* L0859 */         Alert.alert('Success', 'Task updated successfully!');
/* L0860 */ 
/* L0861 */       } catch (error) {
/* L0862 */         Alert.alert('Task Error', error.message);
/* L0863 */       }
/* L0864 */ 
/* L0865 */       return;
/* L0866 */     }
/* L0867 */ 
/* L0868 */     let selectedInterns = [];
/* L0869 */ 
/* L0870 */     if (assignmentMode === 'all') {
/* L0871 */       selectedInterns = interns;
/* L0872 */     } else {
/* L0873 */       selectedInterns = interns.filter(
/* L0874 */         intern =>
/* L0875 */           (intern.uid || intern.id) === selectedInternId
/* L0876 */       );
/* L0877 */     }
/* L0878 */ 
/* L0879 */     if (selectedInterns.length === 0) {
/* L0880 */       Alert.alert(
/* L0881 */         'Select Intern',
/* L0882 */         assignmentMode === 'all'
/* L0883 */           ? 'There are no registered interns to assign tasks to.'
/* L0884 */           : 'Please select an intern.'
/* L0885 */       );
/* L0886 */       return;
/* L0887 */     }
/* L0888 */ 
/* L0889 */     try {
/* L0890 */       const createdAt = serverTimestamp();
/* L0891 */ 
/* L0892 */       const assignments = selectedInterns.map(intern => {
/* L0893 */         const internId = intern.uid || intern.id;
/* L0894 */ 
/* L0895 */         return addDoc(
/* L0896 */           collection(db, 'tasks'),
/* L0897 */           {
/* L0898 */             title: taskTitle.trim(),
/* L0899 */             dueDate: taskDate.trim(),
/* L0900 */             priority: taskPriority,
/* L0901 */ 
/* L0902 */             userId: internId,
/* L0903 */             assignedTo: internId,
/* L0904 */             assignedToName: intern.name || 'Intern',
/* L0905 */             assignedToEmail: intern.email || '',
/* L0906 */ 
/* L0907 */             createdBy: user.uid,
/* L0908 */             createdByRole: 'admin',
/* L0909 */ 
/* L0910 */             completed: false,
/* L0911 */ 
/* L0912 */             createdAt,
/* L0913 */             updatedAt: serverTimestamp(),
/* L0914 */           }
/* L0915 */         );
/* L0916 */       });
/* L0917 */ 
/* L0918 */       await Promise.all(assignments);
/* L0919 */ 
/* L0920 */       const count = selectedInterns.length;
/* L0921 */ 
/* L0922 */       resetTaskForm();
/* L0923 */ 
/* L0924 */       Alert.alert(
/* L0925 */         'Success',
/* L0926 */         count === 1
/* L0927 */           ? 'Task assigned successfully!'
/* L0928 */           : `Task assigned successfully to ${count} interns!`
/* L0929 */       );
/* L0930 */ 
/* L0931 */     } catch (error) {
/* L0932 */       Alert.alert('Task Error', error.message);
/* L0933 */     }
/* L0934 */   };
/* L0935 */ 
/* L0936 */   // ========================================
/* L0937 */   // EDIT TASK
/* L0938 */   // ========================================
/* L0939 */ 
/* L0940 */   const editTask = (task) => {
/* L0941 */     if (studentProfile?.role !== 'admin') return;
/* L0942 */ 
/* L0943 */     setTaskTitle(task.title || '');
/* L0944 */     setTaskDate(dateToInputValue(task.dueDate));
/* L0945 */     setTaskPriority(task.priority || 'Medium');
/* L0946 */ 
/* L0947 */     setEditingTaskId(task.id);
/* L0948 */     setShowTaskForm(true);
/* L0949 */ 
/* L0950 */     setAdminTab('Tasks');
/* L0951 */   };
/* L0952 */ 
/* L0953 */   // ========================================
/* L0954 */   // COMPLETE TASK
/* L0955 */   // ========================================
/* L0956 */ 
/* L0957 */   const toggleTask = async (task) => {
/* L0958 */     const user = auth.currentUser;
/* L0959 */     if (!user || task.userId !== user.uid) {
/* L0960 */       Alert.alert('Access Denied', 'You cannot update this task.');
/* L0961 */       return;
/* L0962 */     }
/* L0963 */ 
/* L0964 */     const nextCompleted = !task.completed;
/* L0965 */     const optimistic = tasks.map(t =>
/* L0966 */       t.id === task.id ? { ...t, completed: nextCompleted } : t
/* L0967 */     );
/* L0968 */     setTasks(optimistic);
/* L0969 */     saveCache(CACHE_KEYS.TASKS, optimistic);
/* L0970 */ 
/* L0971 */     if (!isOnline) {
/* L0972 */       await enqueueSyncAction({
/* L0973 */         type: 'TOGGLE_TASK',
/* L0974 */         taskId: task.id,
/* L0975 */         completed: nextCompleted,
/* L0976 */       });
/* L0977 */       scheduleLocalNotification(
/* L0978 */         'Saved Offline',
/* L0979 */         `"${task.title}" will sync automatically when you reconnect.`
/* L0980 */       );
/* L0981 */       return;
/* L0982 */     }
/* L0983 */ 
/* L0984 */     try {
/* L0985 */       await updateDoc(doc(db, 'tasks', task.id), {
/* L0986 */         completed: nextCompleted,
/* L0987 */         updatedAt: serverTimestamp(),
/* L0988 */       });
/* L0989 */       scheduleLocalNotification(
/* L0990 */         nextCompleted ? 'Task Completed!' : 'Task Reopened',
/* L0991 */         task.title
/* L0992 */       );
/* L0993 */     } catch (error) {
/* L0994 */       await enqueueSyncAction({
/* L0995 */         type: 'TOGGLE_TASK',
/* L0996 */         taskId: task.id,
/* L0997 */         completed: nextCompleted,
/* L0998 */       });
/* L0999 */     }
/* L1000 */   };
/* L1001 */ 
/* L1002 */ 
/* L1003 */   // ========================================
/* L1004 */   // DELETE TASK
/* L1005 */   // ========================================
/* L1006 */ 
/* L1007 */   const removeTask = (id) => {
/* L1008 */     if (studentProfile?.role !== 'admin') return;
/* L1009 */ 
/* L1010 */     Alert.alert(
/* L1011 */       'Delete Task',
/* L1012 */       'Are you sure you want to delete this assignment?',
/* L1013 */ 
/* L1014 */       [
/* L1015 */         {
/* L1016 */           text: 'Cancel',
/* L1017 */           style: 'cancel',
/* L1018 */         },
/* L1019 */         {
/* L1020 */           text: 'Delete',
/* L1021 */           style: 'destructive',
/* L1022 */ 
/* L1023 */           onPress: async () => {
/* L1024 */             try {
/* L1025 */               await deleteDoc(doc(db, 'tasks', id));
/* L1279 */   const StatCard = ({ title, value, icon }) => (
/* L1280 */     <View style={styles.statCard}>
/* L1281 */       <Text style={styles.statIcon}>{icon}</Text>
/* L1282 */       <Text style={styles.statValue}>{value}</Text>
/* L1283 */       <Text style={styles.statLabel}>{title}</Text>
/* L1284 */     </View>
/* L1285 */   );
/* L1286 */ 
/* L1287 */   const SectionTitle = ({ children }) => (
/* L1288 */     <Text style={styles.sectionTitle}>{children}</Text>
/* L1289 */   );
/* L1290 */ 
/* L1291 */   // ========================================
/* L1292 */   // STUDENT TASK CARD
/* L1293 */   // ========================================
/* L1294 */ 
/* L1295 */   const TaskCard = ({ task }) => (
/* L1296 */     <View style={styles.taskCard}>
/* L1297 */       <TouchableOpacity
/* L1298 */         style={[
/* L1299 */           styles.check,
/* L1300 */           task.completed && styles.checked,
/* L1301 */         ]}
/* L1302 */         onPress={() => toggleTask(task)}
/* L1303 */       >
/* L1304 */         <Text style={styles.checkText}>
/* L1305 */           {task.completed ? '✓' : ''}
/* L1306 */         </Text>
/* L1307 */       </TouchableOpacity>
/* L1308 */ 
/* L1309 */       <View style={{ flex: 1 }}>
/* L1310 */         <Text
/* L1311 */           style={[
/* L1312 */             styles.taskName,
/* L1313 */             task.completed && styles.strike,
/* L1314 */           ]}
/* L1315 */         >
/* L1316 */           {task.title}
/* L1317 */         </Text>
/* L1318 */ 
/* L1319 */         <Text style={styles.smallText}>
/* L1320 */           Due: {formatDate(task.dueDate)}
/* L1321 */         </Text>
/* L1322 */ 
/* L1323 */         <Text
/* L1324 */           style={{
/* L1325 */             color:
/* L1326 */               task.priority === 'High'
/* L1327 */                 ? '#FF7777'
/* L1328 */                 : task.priority === 'Low'
/* L1329 */                 ? '#62D6A5'
/* L1330 */                 : '#FFAD62',
/* L1331 */             fontSize: 11,
/* L1332 */             marginTop: 5,
/* L1333 */           }}
/* L1334 */         >
/* L1335 */           {task.priority || 'Medium'} Priority
/* L1336 */         </Text>
/* L1337 */ 
/* L1338 */         <Text style={styles.assignedLabel}>
/* L1339 */           {task.createdByRole === 'admin'
/* L1340 */             ? 'ASSIGNED BY ADMIN'
/* L1341 */             : 'PERSONAL TASK'}
/* L1342 */         </Text>
/* L1343 */       </View>
