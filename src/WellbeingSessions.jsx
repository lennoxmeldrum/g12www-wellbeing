import React, { useState } from 'react';
import {
  Pencil,
  Scissors,
  Headphones,
  Activity,
  Footprints,
  Heart,
  BookOpen,
  Sparkles,
  Brain,
  CheckCircle,
  List,
  AlertCircle,
  Lightbulb,
  Clock,
} from 'lucide-react';

const SESSIONS = [
  {
    id: 'doodle',
    title: 'Doodle Therapy',
    subtitle: 'Unwind Your Mind',
    icon: Pencil,
    color: 'bg-purple-500',
    lightColor: 'bg-purple-50',
    borderColor: 'border-purple-200',
    textColor: 'text-purple-700',
    overview:
      "This isn't an art class, and you don't need to be \"good\" at drawing. Doodle therapy is about letting your brain go offline for a bit by putting pen to paper without a plan. We'll use repetitive patterns, scribbles, and free-form drawing to lower cortisol levels and declutter your mind. It's a quiet, low-pressure space to disconnect from the noise of the day.",
    lessonPlan: {
      goal: [
        'Lower stress through repetitive, low-stakes creativity',
        'Remove the pressure of "making art"',
      ],
      flow: [
        {
          time: '0-5 min',
          title: 'Introduction',
          content:
            'Hand out paper/markers. Explain: "There is no grade. Draw lines, circles, or scribbles. Just don\'t stop moving the pen."',
        },
        {
          time: '5-25 min',
          title: 'Quiet Drawing Time',
          content:
            'Quiet drawing time. Play lo-fi beats or instrumental music. Provide simple prompts if they are stuck (e.g., "Fill the page with circles," "Draw a continuous line that never crosses itself").',
        },
        {
          time: '25-30 min',
          title: 'Wrap Up',
          content:
            'Wrap up. Ask: "How did your brain feel while doing that compared to 30 mins ago?"',
        },
      ],
      prep: [
        'A4 paper',
        'Black fine-liners',
        'Colored markers/pencils',
      ],
      whyItWorks:
        'If a student says "I can\'t draw," tell them to just write their name over and over in different styles.',
    },
  },
  {
    id: 'origami',
    title: 'Origami for Focus',
    subtitle: 'Folding into Flow',
    icon: Scissors,
    color: 'bg-pink-500',
    lightColor: 'bg-pink-50',
    borderColor: 'border-pink-200',
    textColor: 'text-pink-700',
    overview:
      'Feeling scattered? Precision creates calm. In this session, we turn flat paper into complex 3D shapes. The focus required to follow the folds forces your brain to stop multitasking and enter a "flow state." It\'s a hands-on way to reset your attention span and walk away with a tangible result.',
    lessonPlan: {
      goal: [
        'Achieve a "flow state" through tactile focus',
        'Practice following instructions and patience',
      ],
      flow: [
        {
          time: '0-5 min',
          title: 'Introduction',
          content:
            'Distribute origami paper. Show the finished model (choose something intermediate, like a crane or a jumping frog).',
        },
        {
          time: '5-25 min',
          title: 'Step-by-Step Folding',
          content:
            'Step-by-step folding. You can lead this, or play a clear YouTube tutorial on a loop/projector. Walk around and help those who get stuck.',
        },
        {
          time: '25-30 min',
          title: 'Final Touches',
          content:
            'Final touches. Let them test/display their creation.',
        },
      ],
      prep: [
        'Square origami paper (plenty of extras for mistakes)',
        'A pre-selected video tutorial or printed diagrams',
      ],
      whyItWorks:
        'Remind them that frustration is part of the process—breathe through the tricky folds.',
    },
  },
  {
    id: 'music',
    title: 'Music Reset / Silent Disco',
    subtitle: 'Reset Your Nervous System',
    icon: Headphones,
    color: 'bg-violet-500',
    lightColor: 'bg-violet-50',
    borderColor: 'border-violet-200',
    textColor: 'text-violet-700',
    overview:
      "Music is the fastest way to change your emotional state. Whether you need to hype yourself up or calm yourself down, this session uses sound to reset your nervous system. You can choose to move and dance it out, or simply sit, close your eyes, and let the playlist wash over you. No talking, just vibes.",
    lessonPlan: {
      goal: [
        'Emotional regulation through music and movement (or stillness)',
        'Creating a judgment-free zone',
      ],
      flow: [
        {
          time: '0-5 min',
          title: 'Set the Rules',
          content:
            'Set the rules: No talking. Eyes can be closed. Movement is optional but encouraged.',
        },
        {
          time: '5-25 min',
          title: 'Play the Playlist',
          content:
            'Play the playlist. Option A (Silent Disco): Students wear headphones with their own music or a synced channel. Option B (Speaker): Play a curated set (start mid-tempo → high energy → cool down).',
        },
        {
          time: '25-30 min',
          title: 'Wind Down',
          content:
            'Fade music out. Quiet sit for 1 minute before leaving.',
        },
      ],
      prep: [
        'Good speakers or headphones system',
        'A pre-made playlist (Spotify/Apple Music)',
      ],
      whyItWorks:
        'Dim the lights if possible. It helps students feel less self-conscious.',
    },
  },
  {
    id: 'stretch',
    title: 'Stretch & Mobility',
    subtitle: 'Undo the Desk Posture',
    icon: Activity,
    color: 'bg-green-500',
    lightColor: 'bg-green-50',
    borderColor: 'border-green-200',
    textColor: 'text-green-700',
    overview:
      "You've been sitting in class, hunching over laptops, and carrying heavy bags. This session focuses on \"undoing\" the student posture. We'll go through a series of gentle mobility drills to open up your chest, loosen your hips, and release tension in your neck and shoulders. You don't need gym clothes—just a willingness to move.",
    lessonPlan: {
      goal: [
        'Counteract physical tension from sitting',
        'Improve posture and blood flow',
      ],
      flow: [
        {
          time: '0-5 min',
          title: 'Introduction',
          content:
            'Intro: "We are undoing the \'student hunch\'."',
        },
        {
          time: '5-25 min',
          title: 'Mobility Routine',
          content:
            'Lead a routine focusing on: Neck rolls and chin tucks. Chest openers (doorway stretches). Hip flexor lunges. Spinal twists.',
        },
        {
          time: '25-30 min',
          title: 'Wrap Up',
          content:
            'Shake it out. Quick body scan: "Where do you feel looser?"',
        },
      ],
      prep: [
        'Space to spread out',
        'No mats needed if standing, but helpful if doing floor work',
      ],
      whyItWorks:
        'Keep it "school uniform friendly" if they aren\'t in gym kits (avoid deep squats or inversions).',
    },
  },
  {
    id: 'walking',
    title: 'Walking Reflection',
    subtitle: 'Moving Meditation',
    icon: Footprints,
    color: 'bg-teal-500',
    lightColor: 'bg-teal-50',
    borderColor: 'border-teal-200',
    textColor: 'text-teal-700',
    overview:
      "Sometimes the best way to solve a problem is to walk away from it. We'll head outside for a guided walk that combines movement with mindfulness. No phones, no podcasts—just walking and observing. It's a simple, scientifically proven way to boost creativity and lower stress.",
    lessonPlan: {
      goal: [
        'Mental clarity through rhythmic movement and nature',
        'Disconnecting from screens',
      ],
      flow: [
        {
          time: '0-5 min',
          title: 'Meet & Set Rules',
          content:
            'Meet at designated spot. Rule: Phones on airplane mode/silent.',
        },
        {
          time: '5-25 min',
          title: 'Guided Walk',
          content:
            'Walk a pre-planned route (campus loop or nearby park). Variation: Give them a question to ponder while walking (e.g., "What is one thing you are proud of surviving this term?").',
        },
        {
          time: '25-30 min',
          title: 'Debrief',
          content:
            'Return. Quick circle debrief: "One word to describe how you feel now."',
        },
      ],
      prep: [
        'Plan a clear, safe 20-minute loop',
        'Check the weather',
      ],
      whyItWorks:
        "Walk at a leisurely pace. This isn't cardio; it's a stroll.",
    },
  },
  {
    id: 'yoga',
    title: 'Pilates/Yoga',
    subtitle: 'Core & Calm',
    icon: Heart,
    color: 'bg-rose-500',
    lightColor: 'bg-rose-50',
    borderColor: 'border-rose-200',
    textColor: 'text-rose-700',
    overview:
      "A low-impact session designed to strengthen your core and lengthen your muscles. We'll combine the precision of Pilates with the breathwork of Yoga. It's challenging but accessible for everyone. Expect to work your muscles, focus on your breathing, and leave feeling taller and more grounded.",
    lessonPlan: {
      goal: [
        'Core activation and conscious breathing',
        'Physical challenge to get out of the head',
      ],
      flow: [
        {
          time: '0-5 min',
          title: 'Setup',
          content:
            'Set up mats. Focus on breath.',
        },
        {
          time: '5-25 min',
          title: 'Flow Sequence',
          content:
            'Flow sequence. Yoga: Sun salutations, Warrior poses, Tree pose. Pilates: The Hundred, plank variations, leg circles.',
        },
        {
          time: '25-30 min',
          title: 'Rest & Stillness',
          content:
            'Savasana (corpse pose) or child\'s pose. 2 minutes of total stillness.',
        },
      ],
      prep: [
        'Yoga mats',
        'Peaceful background music',
      ],
      whyItWorks:
        'Offer modifications. "If this hurts, do this instead."',
    },
  },
  {
    id: 'journaling',
    title: 'Gratitude / Journaling Sprint',
    subtitle: 'Clear Your Mental Clutter',
    icon: BookOpen,
    color: 'bg-amber-500',
    lightColor: 'bg-amber-50',
    borderColor: 'border-amber-200',
    textColor: 'text-amber-700',
    overview:
      'Get the thoughts out of your head and onto paper. This isn\'t a "Dear Diary" session; it\'s a structured sprint. We\'ll use rapid-fire prompts to help you process stress, identify what\'s actually going well, and clear mental blockages. It\'s fast, private, and practical mental hygiene.',
    lessonPlan: {
      goal: [
        'Emotional processing and perspective shifting',
        'Getting clutter out of the brain',
      ],
      flow: [
        {
          time: '0-5 min',
          title: 'Setup',
          content:
            'Hand out paper/journals. Explanation: "Spelling doesn\'t matter. No one will read this but you."',
        },
        {
          time: '5-25 min',
          title: 'Timed Sprints',
          content:
            'Timed Sprints (Teacher reads prompt, gives 3-4 mins to write non-stop). Prompt 1: "Brain Dump: Write everything stressing you out right now." Prompt 2: "What are 3 things that went right this week (even tiny things)?" Prompt 3: "What is one thing you can control about tomorrow?"',
        },
        {
          time: '25-30 min',
          title: 'Rip and Release',
          content:
            '"Rip and Release" (optional: rip up the stress page) or close books.',
        },
      ],
      prep: [
        'Paper/notebooks',
        'Pens',
        'Timer',
      ],
      whyItWorks:
        'The teacher should journal too. It sets the tone of focused quiet.',
    },
  },
  {
    id: 'zumba',
    title: 'Zumba',
    subtitle: 'Sweat & Smile',
    icon: Sparkles,
    color: 'bg-red-500',
    lightColor: 'bg-red-50',
    borderColor: 'border-red-200',
    textColor: 'text-red-700',
    overview:
      "Get out of your head and into your body. Zumba is high-energy, music-driven movement that feels more like a party than a workout. It doesn't matter if you have rhythm or know the steps—the goal is to raise your heart rate and release endorphins. It's loud, fun, and a great stress buster.",
    lessonPlan: {
      goal: [
        'High energy release',
        'Fun and endorphins over accuracy',
      ],
      flow: [
        {
          time: '0-5 min',
          title: 'Warm Up',
          content:
            'Warm up (marching, simple steps). Check for injuries.',
        },
        {
          time: '5-25 min',
          title: 'High Energy Tracks',
          content:
            '3-4 High energy tracks. Follow the leader style. Keep steps repetitive and simple (V-steps, shimmies, grapevine).',
        },
        {
          time: '25-30 min',
          title: 'Cool Down',
          content:
            'Cool down track. Stretch calves and quads.',
        },
      ],
      prep: [
        'Loud speaker',
        'High-energy playlist (Latin pop/Top 40)',
      ],
      whyItWorks:
        'You must have high energy as the leader. If you smile and look silly, they will feel safe to look silly too.',
    },
  },
  {
    id: 'meditation',
    title: 'Micro-Meditation',
    subtitle: 'Stress Relief',
    icon: Brain,
    color: 'bg-blue-500',
    lightColor: 'bg-blue-50',
    borderColor: 'border-blue-200',
    textColor: 'text-blue-700',
    overview:
      "You don't have 20 minutes to meditate during a busy school day—but you do have 3 minutes. This session teaches you \"emergency\" stress relief techniques you can use anywhere: before an exam, during a difficult conversation, or when you're trying to sleep. We'll cover box breathing, grounding techniques, and progressive muscle relaxation.",
    lessonPlan: {
      goal: [
        'Equip students with portable tools for anxiety',
        'Lowering heart rate immediately',
      ],
      flow: [
        {
          time: '0-5 min',
          title: 'Introduction',
          content:
            'Intro: "This is for when you are freaking out before an exam."',
        },
        {
          time: '5-20 min',
          title: 'Guided Techniques',
          content:
            'Guided techniques (5 mins each): Box Breathing: In 4, Hold 4, Out 4, Hold 4. 5-4-3-2-1 Grounding: 5 things you see, 4 feel, 3 hear, 2 smell, 1 taste. Progressive Muscle Relaxation: Tense and release muscle groups from toe to head.',
        },
        {
          time: '20-30 min',
          title: 'Q&A or Quiet Rest',
          content:
            'Open floor Q&A or quiet rest.',
        },
      ],
      prep: [
        'Chairs arranged in a circle or comfy floor seating',
      ],
      whyItWorks:
        "Keep your voice low and slow. Don't rush the counting.",
    },
  },
];

const SessionCard = ({ session, isActive, onClick }) => {
  const Icon = session.icon;
  return (
    <button
      onClick={onClick}
      className={`w-full text-left p-4 rounded-xl transition-all duration-300 mb-3 flex items-center gap-4 group ${
        isActive
          ? `${session.color} text-white shadow-lg scale-102`
          : 'bg-white hover:bg-gray-50 border border-gray-200 hover:border-gray-300'
      }`}
    >
      <div
        className={`p-2 rounded-lg ${
          isActive ? 'bg-white/20' : session.lightColor
        }`}
      >
        <Icon className={`w-6 h-6 ${isActive ? 'text-white' : session.textColor}`} />
      </div>
      <div>
        <h3
          className={`font-bold ${isActive ? 'text-white' : 'text-gray-800'}`}
        >
          {session.buttonTitle || session.title}
        </h3>
      </div>
    </button>
  );
};

export default function WellbeingSessions() {
  const [activeSession, setActiveSession] = useState(SESSIONS[0]);

  return (
    <div className="min-h-screen bg-gray-50 font-sans text-gray-800">
      <header className="bg-white border-b border-gray-200 sticky top-0 z-10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-20 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="bg-emerald-600 p-2 rounded-lg">
              <Heart className="w-6 h-6 text-white" />
            </div>
            <div>
              <h1 className="text-xl font-bold text-gray-900">
                SSIS Grade 12 WWW
              </h1>
              <p className="text-sm text-gray-500">
                Wellbeing Sessions & Teacher Guides
              </p>
            </div>
          </div>
          <div className="hidden md:block text-sm text-gray-500 italic">
            Select a session to view the lesson plan
          </div>
        </div>
      </header>

      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="flex flex-col lg:flex-row gap-8">
          <div className="w-full lg:w-1/3 xl:w-1/4 flex-shrink-0">
            <div className="sticky top-24">
              <h2 className="text-xs font-semibold text-gray-400 uppercase tracking-wider mb-4 px-1">
                Available Sessions
              </h2>
              {SESSIONS.map((session) => (
                <SessionCard
                  key={session.id}
                  session={session}
                  isActive={activeSession.id === session.id}
                  onClick={() => setActiveSession(session)}
                />
              ))}

              <div className="mt-8 bg-emerald-50 p-4 rounded-xl border border-emerald-100">
                <h3 className="text-emerald-800 font-bold flex items-center gap-2 text-sm mb-2">
                  <AlertCircle className="w-4 h-4" />
                  Note to Teachers
                </h3>
                <p className="text-emerald-700 text-xs leading-relaxed">
                  These sessions are 30 minutes long. The goal is not mastery, but a "state change"—helping students shift from stressed/tired to calm/energized.
                </p>
              </div>
            </div>
          </div>

          <div className="w-full lg:w-2/3 xl:w-3/4">
            <div className="bg-white rounded-2xl shadow-sm border border-gray-200 overflow-hidden">
              <div
                className={`p-8 ${activeSession.lightColor} border-b ${activeSession.borderColor}`}
              >
                <div className="flex items-start gap-4">
                  <div
                    className={`p-3 rounded-xl ${activeSession.color} text-white shadow-lg`}
                  >
                    {React.createElement(activeSession.icon, { size: 32 })}
                  </div>
                  <div>
                    <h2
                      className={`text-3xl font-bold ${activeSession.textColor} mb-2`}
                    >
                      {activeSession.title}
                    </h2>
                    <p className="text-xl text-gray-700 font-medium opacity-80">
                      {activeSession.subtitle}
                    </p>
                  </div>
                </div>
              </div>

              <div className="p-8 border-b border-gray-100 bg-white">
                <div className="flex items-center gap-2 mb-4">
                  <BookOpen className={`w-5 h-5 ${activeSession.textColor}`} />
                  <h3 className="text-sm font-bold uppercase tracking-wider text-gray-500">
                    Session Overview
                  </h3>
                </div>
                <div className="bg-gray-50 p-6 rounded-xl border-l-4 border-gray-300 italic text-gray-700 leading-relaxed text-lg">
                  "{activeSession.overview}"
                </div>
              </div>

              <div className="p-8">
                <div className="flex items-center gap-2 mb-6">
                  <List className={`w-5 h-5 ${activeSession.textColor}`} />
                  <h3 className="text-sm font-bold uppercase tracking-wider text-gray-500">
                    Teacher Lesson Plan
                  </h3>
                </div>

                <div className="grid md:grid-cols-2 gap-4 mb-8">
                  <div className="bg-white border border-gray-200 rounded-xl p-5 shadow-sm">
                    <h4
                      className={`font-bold ${activeSession.textColor} mb-3 flex items-center gap-2`}
                    >
                      <CheckCircle className="w-5 h-5" /> Session Goals
                    </h4>
                    <ul className="space-y-2">
                      {activeSession.lessonPlan.goal.map((goal, idx) => (
                        <li
                          key={idx}
                          className="text-sm text-gray-600 flex items-start gap-2"
                        >
                          <span className="mt-1.5 w-1.5 h-1.5 rounded-full bg-gray-400 flex-shrink-0" />
                          <span>{goal}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="bg-white border border-gray-200 rounded-xl p-5 shadow-sm flex flex-col justify-between">
                    <div>
                      <h4
                        className={`font-bold ${activeSession.textColor} mb-3 flex items-center gap-2`}
                      >
                        <Lightbulb className="w-5 h-5" /> Teacher Tip
                      </h4>
                      <p className="text-sm text-gray-600 leading-relaxed">
                        {activeSession.lessonPlan.whyItWorks}
                      </p>
                    </div>
                    <div className="mt-4 pt-4 border-t border-gray-100">
                      <h4 className="font-bold text-gray-800 text-xs uppercase mb-2">
                        Prep Checklist
                      </h4>
                      <ul className="space-y-1">
                        {activeSession.lessonPlan.prep.slice(0, 2).map((item, i) => (
                          <li key={i} className="text-xs text-gray-500 truncate">
                            • {item}
                          </li>
                        ))}
                        {activeSession.lessonPlan.prep.length > 2 && (
                          <li className="text-xs text-gray-400 italic">
                            + {activeSession.lessonPlan.prep.length - 2} more
                            items
                          </li>
                        )}
                      </ul>
                    </div>
                  </div>
                </div>

                <h4 className="font-bold text-gray-800 mb-4 flex items-center gap-2">
                  <Clock className="w-5 h-5 text-gray-400" /> Structure & Flow
                </h4>
                <div className="space-y-4">
                  {activeSession.lessonPlan.flow.map((step, idx) => (
                    <div key={idx} className="group relative flex gap-4">
                      {idx !== activeSession.lessonPlan.flow.length - 1 && (
                        <div className="absolute left-[2.25rem] top-10 bottom-[-1rem] w-0.5 bg-gray-100 group-hover:bg-gray-200 transition-colors" />
                      )}

                      <div
                        className={`w-18 h-12 flex-shrink-0 rounded-lg ${activeSession.lightColor} border ${activeSession.borderColor} flex items-center justify-center text-sm font-bold ${activeSession.textColor}`}
                      >
                        {step.time}
                      </div>

                      <div className="flex-grow pb-2">
                        <h5 className="font-bold text-gray-800 text-lg">
                          {step.title}
                        </h5>
                        <p className="text-gray-600 mt-1 leading-relaxed">
                          {step.content}
                        </p>
                      </div>
                    </div>
                  ))}
                </div>

                <div className="mt-10 bg-gray-50 rounded-xl p-6 border border-gray-200">
                  <h4 className="font-bold text-gray-800 mb-4 flex items-center gap-2">
                    <List className="w-5 h-5 text-gray-400" /> Full Teacher Prep
                    Checklist
                  </h4>
                  <div className="grid sm:grid-cols-2 gap-3">
                    {activeSession.lessonPlan.prep.map((item, idx) => (
                      <div key={idx} className="flex items-start gap-3">
                        <div
                          className={`mt-1 w-4 h-4 rounded border ${activeSession.borderColor} bg-white flex items-center justify-center`}
                        >
                          <div
                            className={`w-2 h-2 rounded-sm ${activeSession.color} opacity-0 group-hover:opacity-100 transition-opacity`}
                          />
                        </div>
                        <span className="text-sm text-gray-600">{item}</span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}
