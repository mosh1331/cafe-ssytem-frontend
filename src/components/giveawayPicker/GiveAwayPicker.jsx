import React, { useState } from 'react';
import * as XLSX from 'xlsx';
import { motion, AnimatePresence } from 'framer-motion';

const WinnerPicker = () => {
    const [participants, setParticipants] = useState([]);
    const [isSpinning, setIsSpinning] = useState(false);
    const [currentIndex, setCurrentIndex] = useState(0);
    const [winner, setWinner] = useState(null);

    const handleFileUpload = (e) => {
        const file = e.target.files[0];
        const reader = new FileReader();
        reader.onload = (evt) => {
            const bstr = evt.target.result;
            const wb = XLSX.read(bstr, { type: 'binary' });
            const ws = wb.Sheets[wb.SheetNames[0]];
            const data = XLSX.utils.sheet_to_json(ws);

            const list = data.map(row => ({
                username: row.Username || row.username || "Unknown",
                comment: row['Comment Text'] || row.comment || ""
            }));
            setParticipants(list);
        };
        reader.readAsBinaryString(file);
    };

    const startSpin = () => {
        if (participants.length === 0) return alert("Upload the Excel sheet first!");

        setWinner(null);
        setIsSpinning(true);

        let spinDuration = 3000;
        let startTime = Date.now();

        const spin = () => {
            const now = Date.now();
            const elapsed = now - startTime;

            if (elapsed < spinDuration) {
                // High speed index change
                setCurrentIndex(Math.floor(Math.random() * participants.length));
                setTimeout(spin, 50); // Updates every 50ms (cleaner blur effect)
            } else {
                // Pick final winner
                const winIdx = Math.floor(Math.random() * participants.length);
                setCurrentIndex(winIdx);
                setWinner(participants[winIdx]);
                setIsSpinning(false);
            }
        };

        spin();
    };

    return (
        <div style={styles.container}>
            <header style={styles.header}>
                <motion.div
                    initial={{ opacity: 0, y: -20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.8 }}
                >
                    <span style={styles.milestoneBadge}>700 FOLLOWERS MILESTONE</span>
                    <h1 style={styles.mainTitle}>Leu.Tote <span style={styles.glowText}>Giveaway</span></h1>
                    <p style={styles.subTitle}>Celebrating our community growth ✨</p>
                </motion.div>
            </header>

            {!participants.length ? (
                <div style={styles.uploadBox}>
                    <p>Upload your **Qualified** Excel file:</p>
                    <input type="file" accept=".xlsx, .xls" onChange={handleFileUpload} />
                </div>
            ) : (
                <div style={styles.pickerBox}>
                    <div style={styles.displayArea}>
                        {/* We only animate when NOT spinning or when a winner is found.
               During the spin, we show a simple, non-animated div for performance and accuracy.
            */}
                        {isSpinning ? (
                            <div style={styles.cyclingName}>
                                @{participants[currentIndex]?.username}
                            </div>
                        ) : (
                            <AnimatePresence mode="wait">
                                <motion.div
                                    key={winner ? 'winner' : currentIndex}
                                    initial={{ scale: 0.8, opacity: 0 }}
                                    animate={{ scale: 1, opacity: 1 }}
                                    style={winner ? styles.winnerName : styles.cyclingName}
                                >
                                    @{participants[currentIndex]?.username}
                                </motion.div>
                            </AnimatePresence>
                        )}

                        {winner && (
                            <motion.div
                                initial={{ y: 20, opacity: 0 }}
                                animate={{ y: 0, opacity: 1 }}
                                style={styles.commentText}
                            >
                                <hr style={{ borderColor: '#eee', margin: '20px 0' }} />
                                <strong>Winning Comment:</strong>
                                <p >"{winner.comment}"</p>
                            </motion.div>
                        )}
                    </div>

                    <button
                        onClick={startSpin}
                        disabled={isSpinning}
                        style={{ ...styles.button, backgroundColor: isSpinning ? '#ccc' : '#E1306C' }}
                    >
                        {isSpinning ? 'Selecting...' : 'Pick a Winner'}
                    </button>

                    <p style={styles.count}>{participants.length} Qualified Participants</p>
                </div>
            )}
        </div>
    );
};

const styles = {
    container: { fontFamily: 'sans-serif', textAlign: 'center', padding: '50px', background: '#f0f2f5', minHeight: '100vh' },
    title: { color: '#1c1e21', marginBottom: '30px', fontSize: '2.5rem' },
    uploadBox: { border: '2px dashed #bec3c9', padding: '40px', borderRadius: '12px', background: 'white', maxWidth: '500px', margin: '0 auto' },
    pickerBox: { background: 'white', padding: '40px', borderRadius: '20px', boxShadow: '0 12px 28px rgba(0,0,0,0.12)', maxWidth: '550px', margin: '0 auto' },
    displayArea: { minHeight: '250px', display: 'flex', flexDirection: 'column', justifyContent: 'center', alignItems: 'center' },
    cyclingName: { fontSize: '2.2rem', fontWeight: 'bold', color: '#65676b' },
    winnerName: { fontSize: '3.5rem', fontWeight: '800', color: '#42b72a', lineBreak: 'anywhere' },
    commentText: { marginTop: '10px', color: '#1c1e21', fontSize: '1.1rem', lineHeight: '1.5' },
    button: { marginTop: '30px', padding: '16px 48px', fontSize: '1.25rem', fontWeight: 'bold', color: 'white', border: 'none', borderRadius: '8px', cursor: 'pointer', boxShadow: '0 4px 12px rgba(0,0,0,0.15)' },
    count: { marginTop: '25px', fontSize: '0.85rem', color: '#8a8d91', textTransform: 'uppercase', letterSpacing: '1px' }
    , container: {
        fontFamily: "'Inter', sans-serif", // Clean, modern font
        textAlign: 'center',
        padding: '50px',
        background: '#0f0f10', // Darker, premium background
        minHeight: '100vh',
        color: '#ffffff'
    },
    header: {
        marginBottom: '50px'
    },
    milestoneBadge: {
        background: 'rgba(225, 48, 108, 0.2)', // Soft Instagram Pink
        color: '#E1306C',
        padding: '6px 16px',
        borderRadius: '20px',
        fontSize: '0.85rem',
        fontWeight: '700',
        letterSpacing: '2px',
        border: '1px solid #E1306C'
    },
    mainTitle: {
        fontSize: '3.5rem',
        fontWeight: '900',
        margin: '15px 0 5px 0',
        letterSpacing: '-1px',
        color: '#fff'
    },
    glowText: {
        // Gradient text effect
        background: 'linear-gradient(45deg, #f09433 0%, #e6683c 25%, #dc2743 50%, #cc2366 75%, #bc1888 100%)',
        WebkitBackgroundClip: 'text',
        WebkitTextFillColor: 'transparent',
    },
    subTitle: {
        color: '#8e8e93',
        fontSize: '1.2rem',
        fontWeight: '400'
    },
    // Update your pickerBox to stand out against the dark background
    pickerBox: {
        background: '#1c1c1e',
        padding: '40px',
        borderRadius: '24px',
        boxShadow: '0 20px 40px rgba(0,0,0,0.4)',
        maxWidth: '550px',
        margin: '0 auto',
        border: '1px solid #3a3a3c'
    },
    cyclingName: {
        fontSize: '2.2rem',
        fontWeight: 'bold',
        color: '#ffffff' // White text for the names
    },
    winnerName: {
        fontSize: '3.5rem',
        fontWeight: '800',
        color: '#42b72a',
        textShadow: '0 0 20px rgba(66, 183, 42, 0.4)'
    },
    button: {
        marginTop: '30px',
        padding: '18px 50px',
        fontSize: '1.3rem',
        fontWeight: 'bold',
        color: 'white',
        border: 'none',
        borderRadius: '12px',
        cursor: 'pointer',
        background: 'linear-gradient(45deg, #f09433, #e6683c, #dc2743, #cc2366, #bc1888)',
        boxShadow: '0 4px 15px rgba(220, 39, 67, 0.4)',
        transition: 'transform 0.2s ease',
    },

    commentCard: {
        marginTop: '30px',
        padding: '25px',
        background: 'rgba(255, 255, 255, 0.05)', // Glass effect
        borderRadius: '16px',
        border: '1px solid rgba(255, 255, 255, 0.1)',
        position: 'relative',
        width: '100%',
        boxSizing: 'border-box',
        backdropFilter: 'blur(10px)',
        textAlign: 'left', // Professional quote alignment
    },
    quoteIcon: {
        position: 'absolute',
        top: '-10px',
        left: '20px',
        fontSize: '4rem',
        color: '#E1306C',
        fontFamily: 'serif',
        lineHeight: '1',
        opacity: '0.5'
    },
    commentText: {
        color: '#efeff4',
        fontSize: '1.1rem',
        lineHeight: '1.6',
        margin: '10px 0',
        fontStyle: 'italic',
        position: 'relative',
        zIndex: 1,
        paddingLeft: '10px'
    },
    commentFooter: {
        marginTop: '15px',
        display: 'flex',
        justifyContent: 'flex-end',
        borderTop: '1px solid rgba(255, 255, 255, 0.1)',
        paddingTop: '10px'
    },
    verifiedBadge: {
        fontSize: '0.75rem',
        color: '#42b72a',
        textTransform: 'uppercase',
        fontWeight: 'bold',
        letterSpacing: '1px',
        display: 'flex',
        alignItems: 'center',
        gap: '5px'
    }

    // Add a hover effect for your button in your JSX like: 
    // onMouseEnter={(e) => e.target.style.transform = 'scale(1.05)'}

};

export default WinnerPicker;