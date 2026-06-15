'use client';

import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import RetroPixelHoverAvatar from '../components/RetroPixelHoverAvatar';

// Define TS Types
interface InventoryItem {
  id: string;
  name: string;
  type: string;
  icon: string;
  color: string;
  level: string;
  description: string;
  equipped: boolean;
}

interface QuestObjective {
  id: string;
  text: string;
  completed: boolean;
}

interface Quest {
  id: string;
  title: string;
  location: string;
  duration: string;
  status: 'ACTIVE' | 'COMPLETED';
  objectives: QuestObjective[];
  loot: { name: string; icon: string }[];
}

interface Beast {
  no: string;
  id: string;
  title: string;
  type: string;
  imageUrl: string;
  stars: string;
  gets: string;
  description: string;
}

// 1. Core Data Constants
const INVENTORY_ITEMS_DATA: InventoryItem[] = [
  {
    id: 'react',
    name: 'React.js',
    type: 'Potion',
    icon: 'fluid_med',
    color: 'text-tertiary',
    level: 'Lvl 99',
    description: 'A potent mix of virtual DOM and reactive state. Increases UI agility by 200%. Includes hooks and fast-rebuilding components.',
    equipped: true,
  },
  {
    id: 'tailwind',
    name: 'Tailwind CSS',
    type: 'Armor',
    icon: 'shield',
    color: 'text-tertiary-container',
    level: 'Lvl 85',
    description: 'Ultra-lightweight utility fabric. Provides absolute immunity to bloated CSS files and speeds up design layouts by 4x.',
    equipped: true,
  },
  {
    id: 'python',
    name: 'Python',
    type: 'Sword',
    icon: 'swords',
    color: 'text-primary',
    level: 'Lvl 72',
    description: 'A versatile blade for general purpose automation and data manipulation. Extremely sharp for scraping, analytics, and scripts.',
    equipped: false,
  },
  {
    id: 'typescript',
    name: 'TypeScript',
    type: 'Scroll',
    icon: 'history_edu',
    color: 'text-[#bb020c]',
    level: 'Lvl 90',
    description: 'Enchanted parchment that reveals typing bugs before they manifest. Absolutely essential for long and high-stakes squad quests.',
    equipped: true,
  },
  {
    id: 'nextjs',
    name: 'Next.js',
    type: 'Portal',
    icon: 'fort',
    color: 'text-on-surface',
    level: 'Lvl 64',
    description: 'Transports users instantly via Server-Side Rendering (SSR). Dramatically reduces bounce rate and strengthens search indexing magic.',
    equipped: false,
  },
  {
    id: 'nodejs',
    name: 'Node.js',
    type: 'Hammer',
    icon: 'gavel',
    color: 'text-tertiary',
    level: 'Lvl 77',
    description: 'Powerful tool for backend plumbing. Can build sturdy, high-concurrency monoliths and asynchronous micro-servers in seconds.',
    equipped: true,
  },
];

const INITIAL_QUESTS: Quest[] = [
  {
    id: 'fintech',
    title: 'QUEST: THE FINTECH FRONTIER',
    location: 'PAYVOID SYSTEMS INC.',
    duration: 'JAN 2023 - PRESENT',
    status: 'ACTIVE',
    objectives: [
      { id: 'fin1', text: 'Architecting a high-concurrency payment gateway handling 10k+ TPS.', completed: false },
      { id: 'fin2', text: 'Mentoring a party of 5 Junior Devs to reach Mid-Level status.', completed: false },
    ],
    loot: [
      { name: 'GoLang', icon: 'terminal' },
      { name: 'Kubernetes', icon: 'cloud' },
      { name: 'PostgreSQL', icon: 'database' },
    ],
  },
  {
    id: 'social',
    title: 'QUEST: THE SOCIAL MONOLITH',
    location: 'CHIT-CHAT SOCIAL MEDIA',
    duration: 'MAR 2020 - DEC 2022',
    status: 'COMPLETED',
    objectives: [
      { id: 'soc1', text: 'Migrated a legacy Ruby on Rails monolith to a React/Node.js architecture.', completed: true },
      { id: 'soc2', text: 'Reduced load times by 40% using advanced edge caching strategies.', completed: true },
    ],
    loot: [
      { name: 'React', icon: 'widgets' },
      { name: 'Node.js', icon: 'settings_ethernet' },
      { name: 'AWS', icon: 'hub' },
    ],
  },
  {
    id: 'startup',
    title: 'QUEST: THE STARTUP SEED',
    location: 'PROTO-LABS',
    duration: 'JUN 2018 - FEB 2020',
    status: 'COMPLETED',
    objectives: [
      { id: 'start1', text: 'Built MVP from scratch in 3 months using Python/Django.', completed: true },
    ],
    loot: [
      { name: 'Python', icon: 'integration_instructions' },
      { name: 'Django', icon: 'view_quilt' },
    ],
  },
];

const BEASTS_DATA: Beast[] = [
  {
    no: '001',
    id: 'chronos',
    title: 'CHRONOS DASH',
    type: 'WEB TYPE',
    imageUrl: 'https://lh3.googleusercontent.com/aida-public/AB6AXuBbT4knND_hvLSHYj6JkGW2VFA3vJx4QomAHifO217j-UDitgvBcyXhgYxQu2nro1t0Guh_y5_PC5FFc65arJipiY7-62EgutNUPBLmsgdUEy-TNLAE8IGXOgGKSD-fruAk00cbK5fUS6aOpBUNOhq0xReUjtBOnLXTGUmY1bWBqcC7Bbu1xP6mlcwTBPGRPckZOkfIVCA2ETz9IiZLGlQuYJOEcxD977xwvWGf7AaTMWvsUog-GBO8ITN6ObJeMk0pywulcvfb2MU',
    stars: '124',
    gets: '2.1K',
    description: 'A temporal management interface designed for high-frequency trading tasks. Built with React and optimized for low-latency visual feedback.',
  },
  {
    no: '042',
    id: 'neural',
    title: 'NEURAL NEXUS',
    type: 'AI TYPE',
    imageUrl: 'https://lh3.googleusercontent.com/aida-public/AB6AXuBbT4knND_hvLSHYj6JkGW2VFA3vJx4QomAHifO217j-UDitgvBcyXhgYxQu2nro1t0Guh_y5_PC5FFc65arJipiY7-62EgutNUPBLmsgdUEy-TNLAE8IGXOgGKSD-fruAk00cbK5fUS6aOpBUNOhq0xReUjtBOnLXTGUmY1bWBqcC7Bbu1xP6mlcwTBPGRPckZOkfIVCA2ETz9IiZLGlQuYJOEcxD977xwvWGf7AaTMWvsUog-GBO8ITN6ObJeMk0pywulcvfb2MU',
    stars: '890',
    gets: '550',
    description: 'Machine learning model visualizer that maps complex neural weights onto a 3D navigable space. Rare holographic edition.',
  },
  {
    no: '151',
    id: 'pixel',
    title: 'PIXEL FORGE',
    type: 'TOOL TYPE',
    imageUrl: 'https://lh3.googleusercontent.com/aida-public/AB6AXuBbT4knND_hvLSHYj6JkGW2VFA3vJx4QomAHifO217j-UDitgvBcyXhgYxQu2nro1t0Guh_y5_PC5FFc65arJipiY7-62EgutNUPBLmsgdUEy-TNLAE8IGXOgGKSD-fruAk00cbK5fUS6aOpBUNOhq0xReUjtBOnLXTGUmY1bWBqcC7Bbu1xP6mlcwTBPGRPckZOkfIVCA2ETz9IiZLGlQuYJOEcxD977xwvWGf7AaTMWvsUog-GBO8ITN6ObJeMk0pywulcvfb2MU',
    stars: '45',
    gets: '12K',
    description: 'A custom asset generator for 8-bit games. Features a retro-canvas with modern export capabilities and dither support.',
  },
  {
    no: '013',
    id: 'void',
    title: 'VOID SHELL',
    type: 'SYS TYPE',
    imageUrl: 'https://lh3.googleusercontent.com/aida-public/AB6AXuBbT4knND_hvLSHYj6JkGW2VFA3vJx4QomAHifO217j-UDitgvBcyXhgYxQu2nro1t0Guh_y5_PC5FFc65arJipiY7-62EgutNUPBLmsgdUEy-TNLAE8IGXOgGKSD-fruAk00cbK5fUS6aOpBUNOhq0xReUjtBOnLXTGUmY1bWBqcC7Bbu1xP6mlcwTBPGRPckZOkfIVCA2ETz9IiZLGlQuYJOEcxD977xwvWGf7AaTMWvsUog-GBO8ITN6ObJeMk0pywulcvfb2MU',
    stars: '310',
    gets: '90',
    description: 'A minimalist CLI theme with a focus on deep contrast and focus-oriented typography. Evolution of the classic terminal.',
  },
  {
    no: '088',
    id: 'mana',
    title: 'MANA LINK',
    type: 'SOCIAL TYPE',
    imageUrl: 'https://lh3.googleusercontent.com/aida-public/AB6AXuBbT4knND_hvLSHYj6JkGW2VFA3vJx4QomAHifO217j-UDitgvBcyXhgYxQu2nro1t0Guh_y5_PC5FFc65arJipiY7-62EgutNUPBLmsgdUEy-TNLAE8IGXOgGKSD-fruAk00cbK5fUS6aOpBUNOhq0xReUjtBOnLXTGUmY1bWBqcC7Bbu1xP6mlcwTBPGRPckZOkfIVCA2ETz9IiZLGlQuYJOEcxD977xwvWGf7AaTMWvsUog-GBO8ITN6ObJeMk0pywulcvfb2MU',
    stars: '1.4K',
    gets: '6.7K',
    description: 'A decentralized messaging protocol that uses gamified reputation systems. Top tier utility beast.',
  },
  {
    no: '104',
    id: 'ember',
    title: 'EMBER SCRIPT',
    type: 'MOBILE TYPE',
    imageUrl: 'https://lh3.googleusercontent.com/aida-public/AB6AXuBbT4knND_hvLSHYj6JkGW2VFA3vJx4QomAHifO217j-UDitgvBcyXhgYxQu2nro1t0Guh_y5_PC5FFc65arJipiY7-62EgutNUPBLmsgdUEy-TNLAE8IGXOgGKSD-fruAk00cbK5fUS6aOpBUNOhq0xReUjtBOnLXTGUmY1bWBqcC7Bbu1xP6mlcwTBPGRPckZOkfIVCA2ETz9IiZLGlQuYJOEcxD977xwvWGf7AaTMWvsUog-GBO8ITN6ObJeMk0pywulcvfb2MU',
    stars: '92',
    gets: '440',
    description: 'A scripting language for mobile game development that compiles down to native instructions. Highly efficient predator.',
  },
];

const pageVariants = {
  initial: (type: 'push' | 'push_back' | 'slide_up') => {
    if (type === 'push') {
      return { x: '100%', y: 0, opacity: 0 };
    }
    if (type === 'push_back') {
      return { x: '-100%', y: 0, opacity: 0 };
    }
    return { x: 0, y: '100%', opacity: 0 };
  },
  animate: {
    x: 0,
    y: 0,
    opacity: 1,
    transition: {
      type: 'tween' as const,
      ease: 'easeInOut' as const,
      duration: 0.35,
    },
  },
  exit: (type: 'push' | 'push_back' | 'slide_up') => {
    if (type === 'push') {
      return { x: '-100%', y: 0, opacity: 0, transition: { duration: 0.3 } };
    }
    if (type === 'push_back') {
      return { x: '100%', y: 0, opacity: 0, transition: { duration: 0.3 } };
    }
    return { x: 0, y: '-100%', opacity: 0, transition: { duration: 0.3 } };
  },
};

// 2. Custom Smiley Pixel Logo Component
const LogoSmiley = () => (
  <div id="pixel-logo-wrapper" className="relative w-10 h-10 aspect-square bg-[#ffd700] border-4 border-[#1e1b13] shadow-[2px_2px_0px_0px_rgba(255,255,255,1),_4px_4px_0px_0px_#1e1b13] flex items-center justify-center overflow-hidden scale-90 sm:scale-100 flex-shrink-0">
    {/* Eyes */}
    <div className="absolute top-[30%] left-[25%] w-2 h-2 bg-[#1e1b13] pixelated" />
    <div className="absolute top-[30%] right-[25%] w-2 h-2 bg-[#1e1b13] pixelated" />
    {/* Mouth */}
    <div className="absolute bottom-[30%] left-[25%] right-[25%] h-2 bg-[#1e1b13] pixelated" />
  </div>
);

export default function RetroPortfolio() {
  // Navigation State
  const [activeTab, setActiveTab] = useState<'profile' | 'inventory' | 'quests' | 'bestiary'>('profile');
  const [transitionType, setTransitionType] = useState<'push' | 'push_back' | 'slide_up'>('push');

  const navigateTo = (tab: 'profile' | 'inventory' | 'quests' | 'bestiary', customTransition?: 'push' | 'push_back' | 'slide_up') => {
    if (customTransition) {
      setTransitionType(customTransition);
    } else {
      if (tab === 'profile') {
        setTransitionType('push_back');
      } else {
        setTransitionType('push');
      }
    }
    setActiveTab(tab);
  };

  // Interactive RPG Stats State
  const [level, setLevel] = useState<number>(99);
  const [exp, setExp] = useState<number>(9001);
  const [saveStatus, setSaveStatus] = useState<string | null>(null);
  const [statsMessage, setStatsMessage] = useState<string>('A wild developer appeared! "I\'ve traveled across the web, searching far and wide... to build interfaces that feel like home."');

  // Inventory Interactive States
  const [inventoryItems, setInventoryItems] = useState<InventoryItem[]>(INVENTORY_ITEMS_DATA);
  const [hoveredItem, setHoveredItem] = useState<InventoryItem | null>(null);
  const [selectedItem, setSelectedItem] = useState<InventoryItem>(INVENTORY_ITEMS_DATA[0]);

  // Quests Interactive States
  const [questsList, setQuestsList] = useState<Quest[]>(INITIAL_QUESTS);
  const [questCategory, setQuestCategory] = useState<'ALL' | 'MAIN' | 'SIDE' | 'SPECIAL'>('ALL');

  // Contact / Battle Mode Overlay State
  const [isNewGameModalOpen, setIsNewGameModalOpen] = useState<boolean>(false);
  const [contactName, setContactName] = useState<string>('');
  const [contactEmail, setContactEmail] = useState('');
  const [contactMessage, setContactMessage] = useState('');
  const [showBattlingAnimation, setShowBattlingAnimation] = useState<boolean>(false);
  const [battleFeedback, setBattleFeedback] = useState<string>('');

  // Synchronize dynamic inventory state save on click
  const handleItemEquipToggle = (id: string) => {
    setInventoryItems(prevItems => {
      const updated = prevItems.map(item => {
        if (item.id === id) {
          return { ...item, equipped: !item.equipped };
        }
        return item;
      });
      // Synchronize the detail description boxes too
      const found = updated.find(x => x.id === id);
      if (found) {
        setSelectedItem(found);
      }
      return updated;
    });

    // Provide EXP boost on equipping things
    setExp(prev => {
      const nextExp = prev + 150;
      if (nextExp >= 9999) {
        setLevel(lvl => lvl + 1);
        return nextExp - 9999;
      }
      return nextExp;
    });
    triggerPopupMessage('SKILL STACK CHANGED! EXP GAINED (+150 EXP)');
  };

  // Toggle objective checks dynamically
  const handleToggleObjective = (questId: string, objId: string) => {
    setQuestsList(prevQuests => {
      return prevQuests.map(q => {
        if (q.id === questId) {
          const updatedObjectives = q.objectives.map(o => {
            if (o.id === objId) {
              const prevCompleted = o.completed;
              // Trigger XP changes
              setExp(currentExp => {
                const amount = prevCompleted ? -350 : 500;
                let nextExp = currentExp + amount;
                if (nextExp < 0) nextExp = 0;
                if (nextExp >= 9999) {
                  setLevel(l => l + 1);
                  return nextExp - 9999;
                }
                return nextExp;
              });
              triggerPopupMessage(prevCompleted ? 'OBJECTIVE CLEARED! (-350 EXP)' : 'OBJECTIVE COMPLETED! (+500 EXP)');
              return { ...o, completed: !o.completed };
            }
            return o;
          });

          // Check if all objectives are completed to auto-advance quest status
          const allDone = updatedObjectives.every(o => o.completed);
          return {
            ...q,
            objectives: updatedObjectives,
            status: allDone ? 'COMPLETED' as const : 'ACTIVE' as const,
          };
        }
        return q;
      });
    });
  };

  // Helper popup message
  const triggerPopupMessage = (msg: string) => {
    setSaveStatus(msg);
    setTimeout(() => {
      setSaveStatus(null);
    }, 3200);
  };

  // Save games state handler
  const handleSaveState = () => {
    triggerPopupMessage('GAME SAVED SUCCESSFULLY TO RETRO MEMORY!');
    if (typeof localStorage !== 'undefined') {
      localStorage.setItem('hero_ret_level', level.toString());
      localStorage.setItem('hero_ret_exp', exp.toString());
    }
  };

  // Simulate battle form submit
  const handleStartBattle = (e: React.FormEvent) => {
    e.preventDefault();
    if (!contactName || !contactEmail || !contactMessage) {
      setBattleFeedback('ERROR: Fill all fields to trigger battle quest!');
      return;
    }
    setShowBattlingAnimation(true);
    setBattleFeedback('Player_One used TRANSMIT! Processing telemetry package...');
    
    setTimeout(() => {
      setBattleFeedback('Target acquired! Critical strike registered successfully! Quest Log updated with new lead.');
      setTimeout(() => {
        setIsNewGameModalOpen(false);
        setShowBattlingAnimation(false);
        setBattleFeedback('');
        setContactMessage('');
        setContactName('');
        setContactEmail('');
        triggerPopupMessage('MESSAGE SENT! BOUNTY COMPLETED (+1000 EXP)');
        setExp(val => {
          const newVal = val + 1000;
          if (newVal >= 9999) {
            setLevel(l => l + 1);
            return newVal - 9999;
          }
          return newVal;
        });
      }, 2000);
    }, 2200);
  };

  // On page load, read state if it exists
  useEffect(() => {
    if (typeof window !== 'undefined' && typeof localStorage !== 'undefined') {
      const savedLvl = localStorage.getItem('hero_ret_level');
      const savedExp = localStorage.getItem('hero_ret_exp');
      
      const tId = setTimeout(() => {
        if (savedLvl) setLevel(parseInt(savedLvl, 10));
        if (savedExp) setExp(parseInt(savedExp, 10));
      }, 0);
      
      return () => clearTimeout(tId);
    }
  }, []);

  return (
    <div className="bg-menu min-h-screen text-on-surface font-mono relative overflow-x-hidden flex flex-col justify-between" id="retro-rpg-root">
      
      {/* 3D Landscape background (Farm background embedded as page container decoration) */}
      <div 
        id="bg-landscape-accent" 
        className="absolute inset-0 bg-cover bg-center pointer-events-none opacity-40 z-0 bg-repeat-y" 
        style={{ backgroundImage: `url('https://lh3.googleusercontent.com/aida-public/AB6AXuBbT4knND_hvLSHYj6JkGW2VFA3vJx4QomAHifO217j-UDitgvBcyXhgYxQu2nro1t0Guh_y5_PC5FFc65arJipiY7-62EgutNUPBLmsgdUEy-TNLAE8IGXOgGKSD-fruAk00cbK5fUS6aOpBUNOhq0xReUjtBOnLXTGUmY1bWBqcC7Bbu1xP6mlcwTBPGRPckZOkfIVCA2ETz9IiZLGlQuYJOEcxD977xwvWGf7AaTMWvsUog-GBO8ITN6ObJeMk0pywulcvfb2MU')` }}
      />

      {/* Floating Save/Status Alert box (Retro RPG tooltip style) */}
      <AnimatePresence>
        {saveStatus && (
          <motion.div
            initial={{ opacity: 0, y: -50, scale: 0.9 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, scale: 0.9 }}
            className="fixed top-24 left-[5%] right-[5%] md:left-auto md:right-12 md:max-w-md z-[9999] bg-[#ffe16d] text-[#1e1b13] border-4 border-[#1e1b13] p-4 shadow-[4px_4px_0px_0px_#1e1b13] flex items-center gap-3 font-bold"
          >
            <span className="material-symbols-outlined text-secondary animate-bounce">swords</span>
            <span className="text-sm uppercase tracking-tight">{saveStatus}</span>
          </motion.div>
        )}
      </AnimatePresence>

      {/* 3. Global Navbar */}
      <header className="fixed top-0 left-0 w-full z-50 bg-surface border-b-4 border-on-surface shadow-[4px_4px_0px_0px_#1e1b13]" id="top-nav-bar">
        <div className="max-w-6xl mx-auto flex justify-between items-center px-4 py-4 md:px-6">
          
          {/* Logo + Title Section */}
          <div className="flex items-center gap-2 sm:gap-4 select-none cursor-pointer" onClick={() => navigateTo('profile')}>
            <LogoSmiley />
            <h1 className="font-sans text-lg sm:text-2xl font-bold text-primary tracking-tight" id="site-logo-txt">
              HERO_PORTFOLIO
            </h1>
          </div>

          {/* Nav Items Link List */}
          <nav className="hidden md:flex gap-6 items-center">
            <a
              href="#"
              onClick={(e) => {
                e.preventDefault();
                navigateTo('profile');
              }}
              className={`font-mono text-xs uppercase tracking-wider font-bold transition-all px-2 py-1 flex items-center ${
                activeTab === 'profile'
                  ? 'text-secondary font-bold'
                  : 'text-on-surface-variant hover:text-primary hover:translate-y-0.5'
              }`}
            >
              <span className={`mr-1 transition-all ${activeTab === 'profile' ? 'visible' : 'invisible'}`}>▶</span>
              Profile
            </a>
            <a
              href="#"
              onClick={(e) => {
                e.preventDefault();
                navigateTo('inventory');
              }}
              className={`font-mono text-xs uppercase tracking-wider font-bold transition-all px-2 py-1 flex items-center ${
                activeTab === 'inventory'
                  ? 'text-secondary font-bold'
                  : 'text-on-surface-variant hover:text-primary hover:translate-y-0.5'
              }`}
            >
              <span className={`mr-1 transition-all ${activeTab === 'inventory' ? 'visible' : 'invisible'}`}>▶</span>
              Inventory
            </a>
            <a
              href="#"
              onClick={(e) => {
                e.preventDefault();
                navigateTo('quests');
              }}
              className={`font-mono text-xs uppercase tracking-wider font-bold transition-all px-2 py-1 flex items-center ${
                activeTab === 'quests'
                  ? 'text-secondary font-bold'
                  : 'text-on-surface-variant hover:text-primary hover:translate-y-0.5'
              }`}
            >
              <span className={`mr-1 transition-all ${activeTab === 'quests' ? 'visible' : 'invisible'}`}>▶</span>
              Quest Log
            </a>
            <a
              href="#"
              onClick={(e) => {
                e.preventDefault();
                navigateTo('bestiary');
                triggerPopupMessage('MONSTER ARCHIVES PARSED! BESTIARY ACTIVE.');
              }}
              className={`font-mono text-xs uppercase tracking-wider font-bold transition-all px-2 py-1 flex items-center ${
                activeTab === 'bestiary'
                  ? 'text-secondary font-bold'
                  : 'text-on-surface-variant hover:text-primary hover:translate-y-0.5'
              }`}
            >
              <span className={`mr-1 transition-all ${activeTab === 'bestiary' ? 'visible' : 'invisible'}`}>▶</span>
              Bestiary
            </a>
          </nav>

          {/* Action Settings / Mobile Toggle Button */}
          <div className="flex items-center gap-2 sm:gap-4" id="nav-actions">
            {/* Quick Reset Stats Cheat button to make it feel like an RPG */}
            <button
              onClick={() => {
                setExp(9001);
                setLevel(99);
                setQuestsList(INITIAL_QUESTS);
                setInventoryItems(INVENTORY_ITEMS_DATA);
                triggerPopupMessage('ALL CHARACTER STATE STATS RESET!');
              }}
              title="Reset character profile state"
              className="material-symbols-outlined text-on-surface-variant hover:text-secondary text-xl transition-transform hover:rotate-180 cursor-pointer"
            >
              autorenew
            </button>
            <button 
              onClick={() => {
                triggerPopupMessage('RPG MODE STATS: LVL. ' + level + ' | EXP: ' + exp);
              }}
              className="material-symbols-outlined text-on-surface-variant hover:text-primary text-xl"
            >
              settings
            </button>
            {/* Simple Mobile Nav Toggle (flips between tabs in loop on tap for accessibility) */}
            <button
              className="md:hidden material-symbols-outlined text-on-surface-variant hover:text-secondary text-xl"
              onClick={() => {
                const tabsList: ('profile' | 'inventory' | 'quests' | 'bestiary')[] = ['profile', 'inventory', 'quests', 'bestiary'];
                const nextIndex = (tabsList.indexOf(activeTab) + 1) % tabsList.length;
                navigateTo(tabsList[nextIndex]);
                triggerPopupMessage(`SWITCHED TAB: ${tabsList[nextIndex].toUpperCase()}`);
              }}
            >
              menu
            </button>
          </div>
        </div>
      </header>

      {/* 4. Main Body Wrapper */}
      <main className="flex-grow pt-24 pb-12 z-10 px-4 max-w-6xl w-full mx-auto" id="quest-stage-main">
        <AnimatePresence mode="wait">
          
          {/* TAB 1: PROFILE */}
          {activeTab === 'profile' && (
            <motion.div
              key="profile-tab"
              custom={transitionType}
              variants={pageVariants}
              initial="initial"
              animate="animate"
              exit="exit"
              className="mt-6 col-span-12"
              id="profile-panel-stage"
            >
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
                
                {/* Left Side: Trainer card render & Interactive dialogue */}
                <section className="lg:col-span-7 flex flex-col gap-6" id="profile-left-col">
                  
                  {/* Trainer Red Classic Card layout */}
                  <div className="bg-[#d5e3ff] border-4 border-[#1e1b13] shadow-[8px_8px_0px_0px_#1e1b13] p-1 flex flex-col md:flex-row overflow-hidden relative group transition-all hover:scale-[1.01]" id="trainer-card-wrapper">
                    
                    {/* HMR style shine gradient for a real holographic item card */}
                    <div className="holographic-shimmer absolute inset-0 z-10 group-hover:block pointer-events-none" />

                    {/* Left profile image band */}
                    <div className="bg-tertiary text-white p-6 md:w-1/3 flex flex-col items-center justify-center gap-4 border-b-4 md:border-b-0 md:border-r-4 border-[#1e1b13] relative z-20">
                      <div className="w-32 h-32 border-4 border-[#1e1b13] bg-white overflow-hidden relative group">
                        <RetroPixelHoverAvatar
                          realSrc="/input_file_1.png"
                          pixelSrc="/input_file_0.png"
                          alt="Trainer Adi Sprite"
                        />
                      </div>
                      <div className="text-center">
                        <p className="font-mono text-xs uppercase font-extrabold tracking-wider opacity-85">TRAINER</p>
                        <h2 className="font-sans text-2xl font-bold tracking-widest uppercase">ADI</h2>
                      </div>
                    </div>

                    {/* Right core stat bar details */}
                    <div className="flex-grow p-8 bg-surface-container-low flex flex-col justify-between relative z-20">
                      <div className="space-y-6">
                        {/* HP Bar */}
                        <div>
                          <div className="flex justify-between mb-1 select-none">
                            <span className="font-mono text-xs font-bold uppercase tracking-tight">HP: 100/100</span>
                            <span className="font-mono text-xs font-bold text-primary tracking-widest animate-pulse">MAX</span>
                          </div>
                          <div className="stat-bar-bg" title="HP Stat">
                            <div className="stat-bar-fill-hp" />
                          </div>
                        </div>

                        {/* EXP Bar linked directly to reactive state */}
                        <div>
                          <div className="flex justify-between mb-1 select-none">
                            <span className="font-mono text-xs font-bold uppercase tracking-tight">
                              EXP: {exp}/9999
                            </span>
                            <span className="font-mono text-xs font-bold text-on-surface-variant">
                              LVL. {level}
                            </span>
                          </div>
                          <div className="stat-bar-bg" title="Experience Stat">
                            <div 
                              className="stat-bar-fill-exp transition-all duration-300" 
                              style={{ width: `${Math.min(100, (exp / 9999) * 100)}%` }}
                            />
                          </div>
                        </div>

                        {/* Badges Slots */}
                        <div>
                          <p className="font-mono text-[10px] font-bold text-on-surface-variant uppercase tracking-wider mb-2">Acquired Badges Achievements</p>
                          <div className="flex flex-wrap gap-3">
                            <div 
                              onClick={() => {
                                setStatsMessage('You touched the PREMIUM BADGE! "A master sign of pixel layouts. Earned for exceptional CSS structure."');
                                triggerPopupMessage('COMMUNITY CONTRIBUTOR BADGE CHECKED');
                              }}
                              className="w-12 h-12 border-2 border-[#1e1b13] bg-primary-container flex items-center justify-center shadow-[2px_2px_0px_0px_#1e1b13] transition-transform active:scale-95 cursor-pointer"
                              title="Premium Badge"
                            >
                              <span className="material-symbols-outlined text-primary" style={{ fontVariationSettings: "'FILL' 1" }}>workspace_premium</span>
                            </div>
                            <div 
                              onClick={() => {
                                setStatsMessage('You touched the SECURITY SHIELD BADGE! "Awarded for clean client/server API routing proxy configurations."');
                                triggerPopupMessage('SECURITY CONSTRAINTS MET');
                              }}
                              className="w-12 h-12 border-2 border-[#1e1b13] bg-tertiary-container flex items-center justify-center shadow-[2px_2px_0px_0px_#1e1b13] transition-transform active:scale-95 cursor-pointer"
                              title="Shield Badge"
                            >
                              <span className="material-symbols-outlined text-tertiary" style={{ fontVariationSettings: "'FILL' 1" }}>shield</span>
                            </div>
                            <div 
                              onClick={() => {
                                setStatsMessage('You touched the SPECIAL OPS MILITARY BADGE! "Awarded for high concurrency and robust backend integration systems."');
                                triggerPopupMessage('TECHNICAL ARCHITECTURE SECURED');
                              }}
                              className="w-12 h-12 border-2 border-[#1e1b13] bg-secondary-fixed flex items-center justify-center shadow-[2px_2px_0px_0px_#1e1b13] transition-transform active:scale-95 cursor-pointer"
                              title="Military Tech Badge"
                            >
                              <span className="material-symbols-outlined text-secondary" style={{ fontVariationSettings: "'FILL' 1" }}>military_tech</span>
                            </div>
                            <div 
                              onClick={() => {
                                setStatsMessage('This badge slot is locked... "Build 3 more production apps or submit 5 pull requests to unlock."');
                                triggerPopupMessage('SLOT LOCKED');
                              }}
                              className="w-12 h-12 border-2 border-[#1e1b13] bg-surface-container-highest flex items-center justify-center shadow-[2px_2px_0px_0px_#1e1b13] opacity-40 transition-transform active:scale-95 cursor-pointer"
                              title="Locked Badge Slot"
                            >
                              <span className="material-symbols-outlined text-outline">lock</span>
                            </div>
                          </div>
                        </div>
                      </div>

                      {/* Card Bottom Meta Data */}
                      <div className="mt-8 pt-6 border-t-2 border-on-surface-variant/20 flex justify-between items-end">
                        <div>
                          <p className="font-mono text-xs font-bold text-on-surface-variant uppercase">ID No. 001</p>
                          <p className="font-mono text-xs font-bold text-on-surface-variant uppercase">Badges: 8 / 8</p>
                        </div>
                        <div className="bg-on-surface text-surface px-3 py-1 font-mono text-[10px] tracking-tighter select-none font-bold">
                          AUTHENTIC HERO CARD
                        </div>
                      </div>

                    </div>
                  </div>

                  {/* Character Monologue Dialogue Box panel */}
                  <div className="dialogue-box p-6 shadow-[6px_6px_0px_0px_#1e1b13]" id="profile-dialogue-card">
                    <p className="font-mono text-base text-on-surface leading-relaxed whitespace-pre-wrap select-none">
                      {statsMessage}
                    </p>
                  </div>
                </section>

                {/* Right Side Column: Primary buttons and active task trackers */}
                <aside className="lg:col-span-5 flex flex-col gap-8" id="profile-right-col">
                  
                  {/* Action buttons list */}
                  <div className="flex flex-col gap-4" id="profile-cta-wrapper">
                    <button
                      onClick={() => {
                        navigateTo('quests', 'slide_up');
                        triggerPopupMessage('QUEST LOG EXPERIENCE PANELS REVEALED!');
                      }}
                      className="pixel-border bg-primary-container text-on-primary-container py-6 px-8 font-sans font-bold text-lg uppercase tracking-wider flex items-center justify-center gap-4 group cursor-pointer active:translate-y-1 active:shadow-none transition-all duration-75"
                    >
                      <span className="material-symbols-outlined group-hover:scale-125 group-hover:text-secondary transition-transform">play_arrow</span>
                      Press Start to Explore
                    </button>
                    
                    <button
                      onClick={handleSaveState}
                      className="pixel-border bg-white text-on-surface py-4 px-8 font-mono text-xs font-extrabold uppercase tracking-widest flex items-center justify-center gap-4 cursor-pointer active:translate-y-1 active:shadow-none transition-all duration-75"
                    >
                      <span className="material-symbols-outlined">save</span>
                      Save Game State
                    </button>
                  </div>

                  {/* Quest log overview checklist */}
                  <div className="bg-surface border-4 border-on-surface shadow-[4px_4px_0px_0px_#1e1b13]" id="quest-preview-summary-box">
                    <div className="bg-on-surface text-white p-3 flex justify-between items-center select-none font-bold">
                      <span className="font-mono text-xs tracking-wider uppercase">QUEST LOG PREVIEW</span>
                      <span className="font-mono text-[10px] tracking-tight uppercase bg-secondary px-2 py-0.5">3 ACTIVE TASK LINES</span>
                    </div>

                    <div className="p-4 space-y-4">
                      {/* Quest item 1 */}
                      <div className="flex gap-4 items-start border-b border-on-surface/10 pb-4">
                        <div 
                          onClick={() => {
                            setStatsMessage('You inspected Quest Category Fintech! "Tackle refactoring the monolithic codebase to optimize response metrics."');
                            triggerPopupMessage('QUEST PREVIEW CHECKED');
                          }}
                          className="w-6 h-6 border-2 border-on-surface shrink-0 flex items-center justify-center bg-primary cursor-pointer active:scale-90 transition-transform"
                        >
                          <span className="material-symbols-outlined text-[14px] text-white font-black">check</span>
                        </div>
                        <div>
                          <h4 className="font-mono text-xs font-bold uppercase tracking-wide text-on-surface">Refactor Legacy Code</h4>
                          <p className="font-mono text-xs text-on-surface-variant">Cleared the technical debt forest safely.</p>
                        </div>
                      </div>

                      {/* Quest item 2 */}
                      <div className="flex gap-4 items-start border-b border-on-surface/10 pb-4">
                        <div 
                          onClick={() => {
                            setStatsMessage('You inspected Quest Category Performance! "Tune load timers, CSS trees, and script modules to exceed target scoring benchmarks."');
                            triggerPopupMessage('QUEST PREVIEW CHECKED');
                          }}
                          className="w-6 h-6 border-2 border-on-surface shrink-0 cursor-pointer active:scale-90 transition-transform bg-surface h-6"
                        />
                        <div>
                          <h4 className="font-mono text-xs font-bold uppercase tracking-wide text-on-surface">Optimize Performance</h4>
                          <p className="font-mono text-xs text-on-surface-variant text-amber-900 font-semibold">Reach 90+ Lighthouse speed scores.</p>
                        </div>
                      </div>

                      {/* Quest item 3 */}
                      <div className="flex gap-4 items-start">
                        <div 
                          onClick={() => {
                            setStatsMessage('You inspected Quest Category Feature! "Create custom user experience components aligned to layout guidelines."');
                            triggerPopupMessage('QUEST PREVIEW CHECKED');
                          }}
                          className="w-6 h-6 border-2 border-on-surface shrink-0 cursor-pointer active:scale-90 transition-transform bg-surface h-6"
                        />
                        <div>
                          <h4 className="font-mono text-xs font-bold uppercase tracking-wide text-on-surface">New Feature Quest</h4>
                          <p className="font-mono text-xs text-on-surface-variant">Implement and unlock the dark mode toggle.</p>
                        </div>
                      </div>
                    </div>
                  </div>

                </aside>
              </div>
            </motion.div>
          )}

          {/* TAB 2: INVENTORY */}
          {activeTab === 'inventory' && (
            <motion.div
              key="inventory-tab"
              custom={transitionType}
              variants={pageVariants}
              initial="initial"
              animate="animate"
              exit="exit"
              className="mt-6 col-span-12"
              id="inventory-stage-panel"
            >
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
                
                {/* Left side grid & detail description panel */}
                <div className="lg:col-span-8 flex flex-col gap-6" id="inventory-mesh-box">
                  
                  {/* Category Title bar */}
                  <div className="bg-primary text-on-primary p-4 border-4 border-on-surface shadow-[4px_4px_0px_0px_#1e1b13] select-none">
                    <h1 className="font-sans text-3xl font-bold uppercase tracking-tight">Technical Inventory</h1>
                  </div>

                  {/* 5x5 Inventory Grid of Slots */}
                  <div className="bg-surface-container-high p-6 border-4 border-on-surface shadow-[4px_4px_0px_0px_#1e1b13] grid grid-cols-3 sm:grid-cols-4 md:grid-cols-5 gap-4" id="slots-grid-pane">
                    
                    {/* Render active item slots */}
                    {inventoryItems.map((item) => {
                      const isEquipped = item.equipped;
                      const isDetailSelected = selectedItem.id === item.id;
                      
                      return (
                        <div
                          key={item.id}
                          onMouseEnter={() => setHoveredItem(item)}
                          onMouseLeave={() => setHoveredItem(null)}
                          onClick={() => {
                            setSelectedItem(item);
                            setStatsMessage(`Inspected ${item.name}! Type: ${item.type}. Click item to toggle slot equipment!`);
                          }}
                          className={`aspect-square bg-surface border-4 border-on-surface flex flex-col items-center justify-center cursor-pointer transition-all relative group shadow-[2px_2px_0px_0px_#1e1b13] hover:translate-y-0.5 hover:translate-x-0.5 hover:shadow-none p-1 ${
                            isDetailSelected ? 'bg-primary-container border-secondary' : ''
                          }`}
                          title={`Click to view ${item.name}`}
                        >
                          {/* Active holographic reflection ring */}
                          <div className="holographic-shimmer absolute inset-0 z-10" />

                          {/* Material Symbol styled for retro item style */}
                          <span 
                            className={`text-3xl ${item.color} select-none transition-transform group-hover:scale-110`}
                            style={{ fontVariationSettings: "'FILL' 1" }}
                          >
                            {item.icon}
                          </span>

                          <p className="font-mono text-[9px] font-bold mt-1 uppercase text-[#1e1b13] truncate max-w-full text-center select-none">
                            {item.name}
                          </p>

                          {/* Level badge inside slot */}
                          <div className="absolute top-1 right-1 bg-[#1e1b13] text-white text-[7px] font-bold px-1 py-0.2 select-none">
                            {item.level.replace('Lvl ', 'L')}
                          </div>

                          {/* Equipped indicator dot */}
                          {isEquipped && (
                            <div className="absolute bottom-1 right-1 w-2.5 h-2.5 bg-secondary border border-on-surface animate-pulse" title="Equipped" />
                          )}
                        </div>
                      );
                    })}

                    {/* Empty Slots placeholder loop (to pad out the slot inventory mesh to exactly 25 items total) */}
                    {Array.from({ length: Math.max(0, 25 - inventoryItems.length) }).map((_, index) => (
                      <div
                        key={`empty-box-${index}`}
                        className="aspect-square bg-surface-variant border-4 border-outline-variant flex items-center justify-center opacity-45 relative"
                      >
                        {/* Empty pixel center coordinate dot */}
                        <div className="w-1.5 h-1.5 bg-outline" />
                      </div>
                    ))}

                  </div>

                  {/* Selected Item Description Box details block */}
                  <div className="bg-surface-container-lowest p-6 border-4 border-on-surface shadow-[4px_4px_0px_0px_#1e1b13] min-h-[180px] flex flex-col justify-between relative" id="inv-item-detail-descriptions">
                    
                    {/* Interactive holographic light beam style shine */}
                    <div className="holographic-shimmer absolute inset-0 z-10 pointer-events-none" />

                    <div className="relative z-20">
                      
                      {/* Header title */}
                      <div className="flex justify-between items-start border-b-2 border-on-surface/10 pb-2 mb-2">
                        <div>
                          <h2 className="font-sans text-2xl font-bold text-primary uppercase select-none tracking-tight">
                            {hoveredItem ? hoveredItem.name : selectedItem.name}
                          </h2>
                          <p className="font-mono text-xs font-semibold text-outline tracking-wider italic uppercase">
                            Type: {hoveredItem ? hoveredItem.type : selectedItem.type}
                          </p>
                        </div>
                        <span className="font-sans text-xs font-black bg-secondary text-white px-3 py-1 uppercase shadow-[1px_1px_0px_0px_#1e1b13]">
                          {hoveredItem ? hoveredItem.level : selectedItem.level}
                        </span>
                      </div>

                      {/* Description Text paragraph */}
                      <p className="font-mono text-sm leading-relaxed text-on-surface-variant select-none">
                        {hoveredItem ? hoveredItem.description : selectedItem.description}
                      </p>

                    </div>

                    {/* Static/Active equipment actions bar */}
                    <div className="mt-4 flex flex-col sm:flex-row justify-between items-start sm:items-center gap-2 border-t border-on-surface/10 pt-4 z-20">
                      <div className="flex items-center gap-2">
                        {(hoveredItem ? hoveredItem.equipped : selectedItem.equipped) ? (
                          <div className="flex items-center gap-2 font-mono text-[11px] font-bold text-on-surface bg-[#ffe16d] px-3 py-1 border border-on-surface">
                            <span className="material-symbols-outlined text-[16px] text-secondary">check_circle</span>
                            EQUIPPED IN ACTIVE WEB STACK
                          </div>
                        ) : (
                          <div className="font-mono text-[11px] font-semibold text-on-surface-variant bg-surface-container px-3 py-1 border border-outline">
                            INACTIVE IN RETRO ARSENAL
                          </div>
                        )}
                      </div>
                      
                      <button
                        onClick={() => handleItemEquipToggle(hoveredItem ? hoveredItem.id : selectedItem.id)}
                        className="font-sans text-xs font-black text-white bg-secondary px-4 py-2 border-2 border-on-surface shadow-[2px_2px_0px_0px_#1e1b13] active:translate-y-0.5 active:shadow-none hover:bg-red-700 transition-all uppercase whitespace-nowrap"
                      >
                        {(hoveredItem ? hoveredItem.equipped : selectedItem.equipped) ? 'Unequip Skill Item' : 'Equip Active Stack'}
                      </button>
                    </div>

                  </div>

                </div>

                {/* Right side companion profile stats & details */}
                <div className="lg:col-span-4 flex flex-col gap-6" id="inventory-right-col">
                  
                  {/* Avatar panel sheet */}
                  <div className="bg-surface p-6 border-4 border-on-surface shadow-[4px_4px_0px_0px_#1e1b13]" id="avatar-equipment-stack-pane">
                    
                    {/* Header profile cards */}
                    <div className="flex items-center gap-4 mb-6 pb-4 border-b-4 border-on-surface select-none">
                      <div className="w-16 h-16 border-4 border-[#1e1b13] overflow-hidden bg-primary-container relative group">
                        <RetroPixelHoverAvatar
                          realSrc="/input_file_1.png"
                          pixelSrc="https://lh3.googleusercontent.com/aida-public/AB6AXuBeiZAXSEq1KgDP0siGidykzM0SOavzA0xGsD3aMoBLW0-zYGPIq-9JSGdyFu1Qyq8WGy5vnagzUSVf5AXheiX-F3pKrDUC84sdDNYRprsJEZhYFPpAiVKzGasSpCqfkrtL9pIIVmqvJRTjrF3r4d0dyB4ZxFSKpQkw-qY9bBVzCsFDhYZr2El9O3HyYqNKQk745cPgpTln-lKdeQeCAe0RPWeddUmTogg11-0Z7CfgVJlxlu-wOO4B-IsUfkFy3Lxmk5eaixEsaVY"
                          alt="Character avatar sprite style"
                        />
                      </div>
                      <div>
                        <p className="font-mono text-[9px] font-extrabold text-secondary tracking-widest uppercase">LEVEL 99 ARCHITECT</p>
                        <h3 className="font-sans text-lg font-bold text-on-surface uppercase">Player_One</h3>
                      </div>
                    </div>

                    {/* Core equipped dynamic items list */}
                    <h4 className="font-mono text-xs font-bold uppercase mb-4 text-on-surface-variant border-l-4 border-primary pl-2 tracking-wider select-none">
                      Equipped stack
                    </h4>

                    <ul className="flex flex-col gap-3" id="equipped-skills-pane-list">
                      {/* Frontend Slot */}
                      <li className="flex items-center justify-between p-3 bg-surface-container border-2 border-on-surface shadow-[1px_1px_0px_0px_#1e1b13] hover:bg-primary-container cursor-pointer transition-colors group">
                        <div className="flex items-center gap-3">
                          <span className="material-symbols-outlined text-primary group-hover:scale-110 group-hover:rotate-12 transition-transform" style={{ fontVariationSettings: "'FILL' 1" }}>bolt</span>
                          <span className="font-mono text-xs font-bold text-[#1e1b13]">Frontend</span>
                        </div>
                        <span className="font-mono text-[10px] font-extrabold text-primary uppercase tracking-tight bg-white px-2 py-0.5 border border-on-surface">
                          {inventoryItems.find(x => x.id === 'react')?.equipped ? 'React.js' : 'Empty'}
                        </span>
                      </li>

                      {/* Styling Slot */}
                      <li className="flex items-center justify-between p-3 bg-surface-container border-2 border-on-surface shadow-[1px_1px_0px_0px_#1e1b13] hover:bg-primary-container cursor-pointer transition-colors group">
                        <div className="flex items-center gap-3">
                          <span className="material-symbols-outlined text-primary group-hover:scale-110 group-hover:rotate-12 transition-transform" style={{ fontVariationSettings: "'FILL' 1" }}>shield</span>
                          <span className="font-mono text-xs font-bold text-[#1e1b13]">Styling</span>
                        </div>
                        <span className="font-mono text-[10px] font-extrabold text-primary uppercase tracking-tight bg-white px-2 py-0.5 border border-on-surface">
                          {inventoryItems.find(x => x.id === 'tailwind')?.equipped ? 'Tailwind CSS' : 'Empty'}
                        </span>
                      </li>

                      {/* Backend Slot */}
                      <li className="flex items-center justify-between p-3 bg-surface-container border-2 border-on-surface shadow-[1px_1px_0px_0px_#1e1b13] hover:bg-primary-container cursor-pointer transition-colors group">
                        <div className="flex items-center gap-3">
                          <span className="material-symbols-outlined text-primary group-hover:scale-110 group-hover:rotate-12 transition-transform" style={{ fontVariationSettings: "'FILL' 1" }}>gavel</span>
                          <span className="font-mono text-xs font-bold text-[#1e1b13]">Backend</span>
                        </div>
                        <span className="font-mono text-[10px] font-extrabold text-primary uppercase tracking-tight bg-white px-2 py-0.5 border border-on-surface">
                          {inventoryItems.find(x => x.id === 'nodejs')?.equipped ? 'Node.js' : 'Empty'}
                        </span>
                      </li>
                    </ul>

                    {/* Quick Stats Block inside sidebar container */}
                    <div className="mt-8 bg-on-surface text-surface p-4" id="inv-quick-stats-wrapper">
                      <p className="font-mono text-[10px] font-bold mb-3 uppercase tracking-widest select-none">QUICK STATS</p>
                      
                      <div className="flex flex-col gap-3">
                        {/* HP Bar Uptime */}
                        <div className="flex justify-between items-center bg-[#292211] p-2 border border-outline select-none">
                          <span className="text-[10px] font-bold uppercase tracking-tight">HP (Uptime)</span>
                          <div className="w-24 h-2 bg-outline-variant relative">
                            <div className="h-full bg-secondary w-[99%]" />
                          </div>
                        </div>

                        {/* MP Bar Creativity */}
                        <div className="flex justify-between items-center bg-[#292211] p-2 border border-outline select-none">
                          <span className="text-[10px] font-bold uppercase tracking-tight">MP (Creativity)</span>
                          <div className="w-24 h-2 bg-outline-variant relative">
                            <div className="h-full bg-tertiary w-[85%]" />
                          </div>
                        </div>
                      </div>

                    </div>

                  </div>

                  {/* Call to Action Button */}
                  <button
                    onClick={() => {
                      setIsNewGameModalOpen(true);
                      setStatsMessage('You opened the Battle / Quest Command Box! Send telemetry package to establish communications.');
                      triggerPopupMessage('QUEST GENERATING IN BACKGROUND TYPE INTERACTION');
                    }}
                    className="w-full py-4 bg-secondary text-white font-sans font-bold text-lg uppercase tracking-wider border-4 border-on-surface shadow-[4px_4px_0px_0px_#1e1b13] active:translate-y-1 active:shadow-none transition-all cursor-pointer hover:bg-red-700"
                  >
                    Equip New Quest
                  </button>

                </div>

              </div>
            </motion.div>
          )}

          {/* TAB 3: QUEST LOG */}
          {activeTab === 'quests' && (
            <motion.div
              key="quests-tab"
              custom={transitionType}
              variants={pageVariants}
              initial="initial"
              animate="animate"
              exit="exit"
              className="mt-6 col-span-12"
              id="questlogs-stage-panel"
            >
              
              {/* Profile Character Banner header block */}
              <section className="mb-12 bg-surface-container-high border-4 border-on-surface p-6 shadow-[8px_8px_0px_0px_#1e1b13] relative overflow-hidden" id="quests-hero-header">
                
                {/* 4 Decorative dots on right representing player slots */}
                <div className="absolute top-4 right-4 opacity-75 pointer-events-none hidden sm:block">
                  <div className="grid grid-cols-2 gap-2">
                    <div className="w-5 h-5 bg-[#705d00] rounded-full border border-on-surface" />
                    <div className="w-5 h-5 bg-[#bb020c] rounded-full border border-on-surface" />
                    <div className="w-5 h-5 bg-[#005eb2] rounded-full border border-on-surface" />
                    <div className="w-5 h-5 bg-[#ffd700] rounded-full border border-on-surface" />
                  </div>
                </div>

                <div className="flex flex-col md:flex-row gap-8 items-center md:items-start relative z-10" id="quests-sheet-container">
                  
                  {/* Portrait Avatar framing */}
                  <div className="w-32 h-32 border-4 border-on-surface bg-surface-container-lowest overflow-hidden flex-shrink-0 shadow-[4px_4px_0px_0px_#1e1b13] relative">
                    <RetroPixelHoverAvatar
                      realSrc="/input_file_1.png"
                      pixelSrc="https://lh3.googleusercontent.com/aida-public/AB6AXuDD7tBN39djRLcLM_Sm6oHXkFNQLxNtpoa1jd39iAVb0MQAwUhwyBpBLFr-S3p4MT5JkePx_DZwN3XPTJz8matNXc624JfUDgN1NKJKDYW-8o9cIYjxDpxE96LWWqRLdnczXy_aX_A-yd6bO-g5N6ukm0kgQRpXjSdmbax_ie4jagW-CeCuiSwI-NRph-G97VwBCJd-mUdxiotylflK_SOgLeTm6OplDaUC6ag-ahRk0VldC2zNnnTKVkV_bkiPa2Vk5GCkn6esvqw"
                      alt="Charming 8-bit character portrait"
                    />
                  </div>

                  {/* Header text blocks */}
                  <div className="select-none">
                    <h1 className="font-sans text-3xl sm:text-4xl font-black mb-2 text-on-surface tracking-tight leading-none uppercase">
                      Journal: Quest Log
                    </h1>
                    <p className="font-mono text-sm leading-relaxed text-on-surface-variant max-w-2xl">
                      A chronological record of legendary deeds, dangerous encounters, and professional growth. Every task completed brings us closer to Level Max. Click achievements lists to toggle and accumulate EXP points.
                    </p>
                    <div className="mt-4 flex flex-wrap gap-4 font-bold select-none">
                      <span className="font-mono text-xs uppercase bg-primary text-on-primary px-3 py-1 border-2 border-on-surface">
                        LVL. {level}
                      </span>
                      <span className="font-mono text-xs uppercase bg-tertiary text-on-tertiary px-3 py-1 border-2 border-on-surface animate-pulse">
                        EXP: {exp} / 9999
                      </span>
                    </div>
                  </div>

                </div>
              </section>

              {/* Grid split for category directory and main quest files */}
              <div className="grid grid-cols-1 md:grid-cols-12 gap-8 items-start" id="quest-split-matrix">
                
                {/* Left Category sidebar filters */}
                <aside className="md:col-span-3 space-y-6" id="quest-stage-sidebar">
                  
                  {/* Category select panels */}
                  <div className="bg-surface-container border-4 border-on-surface p-4 shadow-[4px_4px_0px_0px_#1e1b13]">
                    <h3 className="font-sans text-base font-bold mb-4 border-b-2 border-on-surface pb-2 select-none">
                      CATEGORIES
                    </h3>
                    <ul className="space-y-3 font-mono text-xs" id="quest-categories-list">
                      <li
                        onClick={() => {
                          setQuestCategory('ALL');
                          triggerPopupMessage('FILTER RESET: SHOWING ALL QUESTS');
                        }}
                        className={`flex items-center gap-2 font-bold cursor-pointer transition-colors ${
                          questCategory === 'ALL' ? 'text-primary scale-102' : 'opacity-65 hover:opacity-100'
                        }`}
                      >
                        <span className="material-symbols-outlined text-[16px] animate-bounce">swords</span>
                        ALL ACTIVE LOGS ({questsList.length})
                      </li>
                      
                      <li
                        onClick={() => {
                          setQuestCategory('MAIN');
                          triggerPopupMessage('FILTER: MAIN BOSS QUESTS');
                        }}
                        className={`flex items-center gap-2 font-bold cursor-pointer transition-colors ${
                          questCategory === 'MAIN' ? 'text-primary scale-102' : 'opacity-65 hover:opacity-100'
                        }`}
                      >
                        <span className="material-symbols-outlined text-[16px]">swords</span>
                        MAIN QUESTS (1)
                      </li>

                      <li
                        onClick={() => {
                          setQuestCategory('SIDE');
                          triggerPopupMessage('FILTER: ACCUMULATED SIDE QUESTS');
                        }}
                        className={`flex items-center gap-2 font-bold cursor-pointer transition-colors ${
                          questCategory === 'SIDE' ? 'text-primary scale-102' : 'opacity-65 hover:opacity-100'
                        }`}
                      >
                        <span className="material-symbols-outlined text-[16px]">shield</span>
                        SIDE QUESTS (2)
                      </li>

                      <li
                        onClick={() => {
                          setQuestCategory('SPECIAL');
                          triggerPopupMessage('FILTER: CONCURRENT SPECIAL CHALLENGES');
                        }}
                        className={`flex items-center gap-2 font-bold cursor-pointer transition-colors ${
                          questCategory === 'SPECIAL' ? 'text-primary scale-102' : 'opacity-65 hover:opacity-100'
                        }`}
                      >
                        <span className="material-symbols-outlined text-[16px]">magic_button</span>
                        SPECIAL EVENTS (0)
                      </li>
                    </ul>
                  </div>

                  {/* Bounty announcement block */}
                  <div className="bg-secondary-container text-white border-4 border-on-surface p-4 shadow-[4px_4px_0px_0px_#1e1b13]" id="quest-bounty-board">
                    <h3 className="font-mono text-xs font-bold mb-2 uppercase tracking-tight">CURRENT BOUNTY</h3>
                    <p className="font-mono text-xs italic text-surface-container select-none">
                      &quot;Find a Lead Senior Role in a high-growth startup environment.&quot;
                    </p>
                    <div className="mt-4 w-full bg-on-surface/25 h-4 border-2 border-on-surface overflow-hidden relative select-none">
                      {/* Quest progress tracker visual bar */}
                      <div className="bg-primary-container h-full w-[75%]" title="Bounty completion tracker" />
                    </div>
                  </div>

                </aside>

                {/* Right side primary quest cards loop wrapper */}
                <div className="md:col-span-9 space-y-8" id="quests-stage-area-list">
                  {questsList
                    .filter(quest => {
                      if (questCategory === 'ALL') return true;
                      if (questCategory === 'MAIN') return quest.status === 'ACTIVE';
                      if (questCategory === 'SIDE') return quest.status === 'COMPLETED';
                      return false; // SPECial is empty
                    })
                    .map(quest => {
                      const isActive = quest.status === 'ACTIVE';
                      
                      return (
                        <article
                          key={quest.id}
                          className={`quest-card bg-surface border-4 border-on-surface transition-transform duration-75 p-0 ${
                            isActive
                              ? 'shadow-[8px_8px_0px_0px_#bb020c] hover:translate-x-0.5 hover:translate-y-0.5 hover:shadow-[4px_4px_0px_0px_#bb020c]'
                              : 'shadow-[8px_8px_0px_0px_#705d00] hover:translate-x-0.5 hover:translate-y-0.5 hover:shadow-[4px_4px_0px_0px_#705d00]'
                          }`}
                        >
                          {/* Inner container holographic sheen */}
                          <div className="relative">
                            
                            {/* Quest header band */}
                            <div
                              className={`p-4 border-b-4 border-on-surface flex justify-between items-center text-white ${
                                isActive
                                  ? 'bg-gradient-to-b from-[#005eb2] to-[#004788]'
                                  : 'bg-primary'
                              }`}
                            >
                              <h2 className="font-sans text-base sm:text-lg font-bold uppercase tracking-tight">{quest.title}</h2>
                              <span
                                className={`font-mono text-[9px] font-bold px-2 py-0.5 border-2 border-on-surface ${
                                  isActive ? 'bg-secondary text-white' : 'bg-surface-container-highest text-[#1e1b13]'
                                }`}
                              >
                                {isActive ? 'ACTIVE' : 'COMPLETED'}
                              </span>
                            </div>

                            {/* Quest Body contents */}
                            <div className="p-6">
                              <div className="flex flex-col md:flex-row justify-between mb-6 border-b border-on-surface/10 pb-4">
                                <div className="mb-2 md:mb-0">
                                  <p className="font-mono text-[10px] font-extrabold text-tertiary uppercase">LOCATION (COMPANY)</p>
                                  <h3 className="font-sans text-base sm:text-lg font-bold text-on-surface uppercase">{quest.location}</h3>
                                </div>
                                <div className="md:text-right">
                                  <p className="font-mono text-[10px] font-extrabold text-outline uppercase">DURATION</p>
                                  <p className="font-mono text-xs font-semibold text-on-surface-variant uppercase">{quest.duration}</p>
                                </div>
                              </div>

                              {/* Objectives subpanel */}
                              <div className="space-y-4">
                                <div>
                                  <h4 className="font-mono text-xs font-extrabold text-on-surface-variant flex items-center gap-2 mb-3">
                                    <span className="material-symbols-outlined text-[16px] text-tertiary">assignment_turned_in</span>
                                    OBJECTIVES (KEY ACHIEVEMENTS)
                                  </h4>
                                  
                                  <ul className="space-y-3 font-mono text-xs">
                                    {quest.objectives.map(obj => {
                                      return (
                                        <li
                                          key={obj.id}
                                          onClick={() => handleToggleObjective(quest.id, obj.id)}
                                          className="flex items-start gap-3 group/item cursor-pointer hover:bg-surface-container-low p-1.5 transition-all outline-none"
                                          title="Click to toggle achievement progress"
                                        >
                                          <div
                                            className={`mt-0.5 w-5 h-5 border-2 border-on-surface flex-shrink-0 flex items-center justify-center transition-colors ${
                                              obj.completed ? 'bg-primary' : 'bg-surface-container group-hover/item:bg-primary-container'
                                            }`}
                                          >
                                            <span
                                              className={`material-symbols-outlined text-[12px] font-bold ${
                                                obj.completed ? 'text-white block' : 'text-primary opacity-0 group-hover/item:opacity-75'
                                              }`}
                                            >
                                              check
                                            </span>
                                          </div>
                                          <p className={`font-mono text-xs text-on-surface select-none leading-normal ${obj.completed ? 'line-through text-outline' : ''}`}>
                                            {obj.text}
                                          </p>
                                        </li>
                                      );
                                    })}
                                  </ul>
                                </div>

                                {/* Loot slots panel */}
                                <div className="pt-4 border-t border-on-surface/5">
                                  <h4 className="font-mono text-xs font-extrabold text-on-surface-variant flex items-center gap-2 mb-3">
                                    <span className="material-symbols-outlined text-[16px] text-primary">card_giftcard</span>
                                    LOOT (SKILLS GAINED)
                                  </h4>
                                  
                                  <div className="flex flex-wrap gap-3">
                                    {quest.loot.map((tool, index) => (
                                      <div
                                        key={`loot-${index}`}
                                        onClick={() => {
                                          setStatsMessage(`Acquired skill loot: ${tool.name}! "This technical armor slot boosts development capability during active battle sprints."`);
                                          triggerPopupMessage(`INSPECTED LOOT ITEM: ${tool.name}`);
                                        }}
                                        className="w-12 h-12 border-2 border-on-surface bg-surface-container-highest flex items-center justify-center shadow-[2px_2px_0px_0px_#1e1b13] hover:translate-y-0.5 hover:shadow-none cursor-pointer transition-all active:scale-95 text-[#1e1b13]"
                                        title={tool.name}
                                      >
                                        <span className="material-symbols-outlined text-primary text-xl select-none" style={{ fontVariationSettings: "'FILL' 1" }}>
                                          {tool.icon === 'database' ? 'database' : (tool.icon === 'terminal' ? 'terminal' : 'cloud')}
                                        </span>
                                      </div>
                                    ))}
                                  </div>
                                </div>

                              </div>
                            </div>

                          </div>
                        </article>
                      );
                    })}
                </div>

              </div>

            </motion.div>
          )}

          {/* TAB 4: BESTIARY */}
          {activeTab === 'bestiary' && (
            <motion.div
              key="bestiary-tab"
              custom={transitionType}
              variants={pageVariants}
              initial="initial"
              animate="animate"
              exit="exit"
              className="mt-6 col-span-12"
              id="bestiary-stage-panel"
            >
              
              {/* Header section introduction card */}
              <section className="mb-12 bg-surface-container-highest border-4 border-on-surface p-6 neo-retro-shadow relative overflow-hidden" id="bestiary-welcome-pouch">
                <div className="relative z-10 select-none">
                  <h1 className="font-sans text-3xl sm:text-4xl font-black mb-2 tracking-tight uppercase text-on-surface leading-none">
                    PROJECT BESTIARY
                  </h1>
                  <p className="font-mono text-sm sm:text-base leading-relaxed text-on-surface-variant max-w-2xl font-semibold">
                    A collection of legendary digital beasts captured and documented throughout the developer&apos;s journey. Click card elements of any beast to inspect individual attack scripts and metrics.
                  </p>
                </div>
                {/* Pixel charging station material icon decoration overlay */}
                <div className="absolute top-4 right-4 opacity-10 pointer-events-none select-none hidden sm:block">
                  <span className="material-symbols-outlined text-[110px]" style={{ fontVariationSettings: "'FILL' 1" }}>charging_station</span>
                </div>
              </section>

              {/* Beasts Grid representation */}
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8" id="bestiary-grid-pane">
                {BEASTS_DATA.map(beast => {
                  
                  // Color picker based on beast number index
                  const headerColor = 
                    beast.no === '001' ? 'bg-tertiary text-on-tertiary' : 
                    beast.no === '042' ? 'bg-secondary text-on-secondary' : 
                    beast.no === '151' ? 'bg-primary text-on-primary' : 
                    beast.no === '013' ? 'bg-inverse-surface text-inverse-on-surface' : 
                    beast.no === '088' ? 'bg-tertiary-container text-on-tertiary-container' : 
                    'bg-secondary-container text-on-secondary-container';

                  return (
                    <article
                      key={beast.id}
                      onClick={() => {
                        setStatsMessage(`Beast entry parsed! ${beast.title}. Stars rating: ${beast.stars}. Description: ${beast.description}`);
                        triggerPopupMessage(`BEAST CHRONICLE OPENED: ${beast.title}`);
                      }}
                      className="card-container group relative bg-surface border-4 border-on-surface shadow-[4px_4px_0px_0px_#1e1b13] flex flex-col cursor-pointer overflow-hidden transition-all duration-75 hover:translate-y-0.5 hover:translate-x-0.5 hover:shadow-none active:scale-[0.99]"
                    >
                      {/* Holographic light reflect overlay */}
                      <div className="holographic-shimmer absolute inset-0 z-20 group-hover:block" />

                      {/* Header block details */}
                      <div className={`${headerColor} px-4 py-2 border-b-4 border-on-surface flex justify-between items-center select-none`}>
                        <span className="font-mono text-xs font-extrabold">NO. {beast.no}</span>
                        <h3 className="font-sans text-sm font-bold uppercase tracking-widest">{beast.title}</h3>
                      </div>

                      {/* Body picture aspects (Foliage landscape hotlink with type tags inside) */}
                      <div 
                        className="aspect-[1.75] bg-cover bg-center border-b-4 border-on-surface relative select-none"
                        style={{ backgroundImage: `url('${beast.imageUrl}')` }}
                      >
                        <div className="absolute bottom-2 right-2 bg-[#1e1b13] text-white px-2 py-1 font-mono text-[9px] uppercase font-bold tracking-tight">
                          {beast.type}
                        </div>
                      </div>

                      {/* Stats and text panel */}
                      <div className="p-4 flex-grow bg-surface-container-low">
                        
                        <div className="grid grid-cols-2 gap-4 mb-4 select-none">
                          <div className="flex items-center gap-2 border-2 border-on-surface p-2 bg-surface font-mono text-[10px] font-extrabold uppercase">
                            <span className="material-symbols-outlined text-primary" style={{ fontVariationSettings: "'FILL' 1" }}>star</span>
                            <span>STARS: {beast.stars}</span>
                          </div>
                          <div className="flex items-center gap-2 border-2 border-on-surface p-2 bg-surface font-mono text-[10px] font-extrabold uppercase">
                            <span className="material-symbols-outlined text-secondary" style={{ fontVariationSettings: "'FILL' 1" }}>download</span>
                            <span>GETS: {beast.gets}</span>
                          </div>
                        </div>

                        <p className="font-mono text-xs text-on-surface-variant leading-relaxed line-clamp-3 select-none">
                          {beast.description}
                        </p>

                      </div>

                      {/* View Action bottom block */}
                      <div className="px-4 py-3 bg-surface-container-highest border-t-2 border-outline-variant flex justify-end relative z-10 select-none">
                        <button className="font-mono text-[10px] font-extrabold text-primary flex items-center group-hover:translate-x-1 duration-75 uppercase">
                          VIEW ENTRY <span className="material-symbols-outlined ml-1 text-sm">arrow_forward</span>
                        </button>
                      </div>

                    </article>
                  );
                })}
              </div>

            </motion.div>
          )}

        </AnimatePresence>
      </main>

      {/* 5. Custom Battle modal Contact Form overlay (Retro Battle Theme) */}
      <AnimatePresence>
        {isNewGameModalOpen && (
          <div className="fixed inset-0 z-[10000] flex items-center justify-center p-4 bg-on-surface/85 backdrop-blur-xs" id="new-game-modal-backdrop">
            <motion.div
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.9, opacity: 0 }}
              className="w-full max-w-lg bg-surface border-4 border-on-surface shadow-[8px_8px_0px_0px_#ba1a1a] overflow-hidden"
              id="new-game-modal-body"
            >
              {/* Battle message banner header */}
              <div className="bg-secondary text-white p-4 font-sans font-bold flex justify-between items-center select-none">
                <span className="flex items-center gap-2 tracking-widest uppercase">
                  <span className="material-symbols-outlined text-white animate-pulse">swords</span>
                  WILD QUEST BATTLE INITIATED!
                </span>
                <button
                  onClick={() => setIsNewGameModalOpen(false)}
                  className="material-symbols-outlined text-white text-xl hover:text-black cursor-pointer"
                >
                  close
                </button>
              </div>

              {/* Form elements */}
              <form onSubmit={handleStartBattle} className="p-6 space-y-4 font-mono text-xs text-on-surface">
                
                {/* Dialogue box helper instructions */}
                <div className="bg-surface-container-low p-3 border-2 border-on-surface select-none">
                  <p className="leading-relaxed">
                    A quest proposal is ready to deploy! Provide tactical core details below to submit telemetry data across to the team.
                  </p>
                </div>

                {/* Input Name field */}
                <div className="space-y-1">
                  <label className="block font-bold uppercase tracking-wider text-on-surface-variant">
                    COMMANDER / CODENAME:
                  </label>
                  <input
                    type="text"
                    required
                    value={contactName}
                    onChange={(e) => setContactName(e.target.value)}
                    placeholder="Enter adventurer name..."
                    className="w-full bg-surface-container-lowest border-2 border-on-surface p-2.5 outline-none font-bold placeholder-outline focus:border-primary uppercase tracking-tight"
                  />
                </div>

                {/* Input Email address */}
                <div className="space-y-1">
                  <label className="block font-bold uppercase tracking-wider text-on-surface-variant">
                    TELEMETRY DIRECT CHANNEL VALUE (EMAIL):
                  </label>
                  <input
                    type="email"
                    required
                    value={contactEmail}
                    onChange={(e) => setContactEmail(e.target.value)}
                    placeholder="Enter adventurer contact mail..."
                    className="w-full bg-surface-container-lowest border-2 border-on-surface p-2.5 outline-none font-bold placeholder-outline focus:border-primary text-xs"
                  />
                </div>

                {/* Message text area */}
                <div className="space-y-1">
                  <label className="block font-bold uppercase tracking-wider text-on-surface-variant">
                    QUEST SCOPE DESCRIPTION:
                  </label>
                  <textarea
                    rows={3}
                    required
                    value={contactMessage}
                    onChange={(e) => setContactMessage(e.target.value)}
                    placeholder="Enter project specifications, budget, or timeline scope..."
                    className="w-full bg-surface-container-lowest border-2 border-on-surface p-2.5 outline-none font-semibold placeholder-outline focus:border-primary text-xs"
                  />
                </div>

                {/* Submit Action Battle buttons */}
                <div className="pt-2 flex flex-col gap-2">
                  <button
                    type="submit"
                    disabled={showBattlingAnimation}
                    className="w-full py-3 bg-[#ffd700] text-[#1e1b13] border-4 border-on-surface shadow-[4px_4px_0px_0px_#1e1b13] font-sans font-black text-[13px] hover:translate-y-0.5 hover:shadow-[2px_2px_0px_0px_#1e1b13] active:translate-y-1 active:shadow-none transition-all uppercase cursor-pointer"
                  >
                    {showBattlingAnimation ? 'BATTLING INTERFACE CONTROLS...' : 'Declaim Battle Proposal'}
                  </button>

                  <button
                    type="button"
                    onClick={() => setIsNewGameModalOpen(false)}
                    className="w-full py-2 bg-surface-container border-2 border-outline hover:bg-surface-dim uppercase text-[10px] font-bold text-on-surface-variant cursor-pointer transition-colors"
                  >
                    REPLAY ESCAPE CMD
                  </button>
                </div>

                {/* Battle simulated log feedback */}
                {battleFeedback && (
                  <div className="bg-[#1e1b13] text-[#ffe16d] p-3 border-2 border-secondary select-none font-bold text-center uppercase tracking-wide">
                    {battleFeedback}
                  </div>
                )}

              </form>
            </motion.div>
          </div>
        )}
      </AnimatePresence>

      {/* 6. Page Footer bar */}
      <footer className="w-full py-8 mt-12 bg-surface border-t-4 border-on-surface px-4 z-10" id="site-footer">
        <div className="max-w-6xl mx-auto flex flex-col md:flex-row justify-between items-center gap-6">
          
          {/* copyright text info label */}
          <div className="font-mono text-[10px] text-on-surface font-black uppercase text-center md:text-left select-none tracking-tight">
            © 2024 PORTFOLIO QUEST - PRESS START TO SAVE STATE
          </div>

          {/* Nav quick triggers and action triggers */}
          <div className="flex flex-wrap items-center justify-center gap-6" id="footer-actions">
            <a 
              href="#" 
              onClick={(e) => {
                e.preventDefault();
                handleSaveState();
              }}
              className="font-mono text-[10px] font-black text-on-surface-variant hover:bg-secondary hover:text-white px-3 py-1 transition-colors uppercase tracking-tight"
            >
              Save Portfolio
            </a>
            <a 
              href="https://github.com" 
              target="_blank" 
              rel="noreferrer"
              className="font-mono text-[10px] font-black text-on-surface-variant hover:bg-secondary hover:text-white px-3 py-1 transition-colors uppercase tracking-tight"
            >
              GitHub
            </a>
            <a 
              href="https://linkedin.com" 
              target="_blank" 
              rel="noreferrer"
              className="font-mono text-[10px] font-black text-on-surface-variant hover:bg-secondary hover:text-white px-3 py-1 transition-colors uppercase tracking-tight"
            >
              LinkedIn
            </a>

            {/* Battle active CTA mailbox button */}
            <button
              onClick={() => {
                setIsNewGameModalOpen(true);
                setStatsMessage('You launched the Wild Quest Battle command module from the footer! Key in adventurers details to begin.');
                triggerPopupMessage('BATTLE INTERNET CONTACT PORTAL ARMED');
              }}
              className="bg-[#ffd700] text-[#1e1b13] hover:bg-yellow-400 border-4 border-on-surface shadow-[4px_4px_0px_0px_#1e1b13] active:translate-y-1 active:shadow-none transition-all font-sans font-bold text-xs uppercase px-4 py-2 flex items-center gap-2 cursor-pointer"
            >
              <span className="material-symbols-outlined text-[16px] text-[#1e1b13]">mail</span>
              New Game
            </button>
          </div>

        </div>
      </footer>

    </div>
  );
}
