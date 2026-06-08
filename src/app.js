const { createElement: h } = React;
const { Calendar, Code2, Handshake, Rocket, Users, Video } = lucide;

const categories = [
  {
    icon: Rocket,
    title: 'Hackathons',
    description: 'Compete, prototype, and launch Stellar-powered ideas with global builders.',
  },
  {
    icon: Code2,
    title: 'Workshops',
    description: 'Learn practical blockchain skills through guided sessions and expert demos.',
  },
  {
    icon: Users,
    title: 'Meetups',
    description: 'Connect with local founders, developers, and community leaders in person.',
  },
  {
    icon: Video,
    title: 'Webinars',
    description: 'Join online conversations covering ecosystem updates, tooling, and strategy.',
  },
];

const featuredEvents = [
  {
    name: 'Stellar Builders Summit',
    date: 'March 18, 2027',
    location: 'San Francisco, CA',
    description: 'A full-day gathering for teams building payments, DeFi, and real-world assets on Stellar.',
  },
  {
    name: 'Soroban Smart Contracts Lab',
    date: 'April 9, 2027',
    location: 'Online',
    description: 'Hands-on workshop covering contract fundamentals, testing workflows, and deployment paths.',
  },
  {
    name: 'Global Community Meetup',
    date: 'May 22, 2027',
    location: 'Lisbon, Portugal',
    description: 'An evening of networking, demos, and ecosystem updates with Stellar community partners.',
  },
];

const stats = [
  { value: '100+', label: 'Events Hosted' },
  { value: '5,000+', label: 'Participants' },
  { value: '50+', label: 'Community Partners' },
];

function Icon({ icon, className }) {
  return h(icon, { className, strokeWidth: 1.8 });
}

function App() {
  return h(
    'main',
    { className: 'min-h-screen overflow-hidden bg-slate-950 text-white' },
    h(
      'section',
      { className: 'relative isolate px-6 pb-24 pt-8 sm:pb-32 lg:px-8' },
      h('div', {
        className:
          'absolute inset-0 -z-10 bg-[radial-gradient(circle_at_top_left,_rgba(20,184,166,0.28),_transparent_34%),radial-gradient(circle_at_top_right,_rgba(59,130,246,0.24),_transparent_32%),linear-gradient(135deg,_#020617_0%,_#0f172a_48%,_#111827_100%)]',
      }),
      h('div', {
        className:
          'absolute left-1/2 top-28 -z-10 h-72 w-72 -translate-x-1/2 rounded-full bg-cyan-400/20 blur-3xl sm:h-96 sm:w-96',
      }),
      h(
        'nav',
        {
          className:
            'mx-auto flex max-w-7xl items-center justify-between rounded-full border border-white/10 bg-white/[0.03] px-5 py-4 backdrop-blur-xl',
        },
        h(
          'div',
          { className: 'flex items-center gap-3' },
          h(
            'div',
            {
              className:
                'grid h-10 w-10 place-items-center rounded-full bg-gradient-to-br from-cyan-300 to-blue-500 shadow-glow',
            },
            h(Icon, { icon: Calendar, className: 'h-5 w-5 text-slate-950' })
          ),
          h('span', { className: 'text-base font-semibold tracking-wide sm:text-lg' }, 'Stellar Event Hub')
        ),
        h(
          'a',
          {
            href: '#events',
            className:
              'hidden rounded-full border border-cyan-300/30 px-4 py-2 text-sm font-medium text-cyan-100 transition hover:border-cyan-200 hover:bg-cyan-300/10 sm:inline-flex',
          },
          'Featured Events'
        )
      ),
      h(
        'div',
        { className: 'mx-auto max-w-5xl py-24 text-center sm:py-32 lg:py-36' },
        h(
          'div',
          {
            className:
              'mb-6 inline-flex rounded-full border border-cyan-300/20 bg-cyan-300/10 px-4 py-2 text-sm font-medium text-cyan-100 shadow-glow',
          },
          'Web3 events for the Stellar ecosystem'
        ),
        h(
          'h1',
          { className: 'text-4xl font-black tracking-tight text-white sm:text-6xl lg:text-7xl' },
          'Discover and Connect Through Stellar Events'
        ),
        h(
          'p',
          { className: 'mx-auto mt-6 max-w-3xl text-lg leading-8 text-slate-300 sm:text-xl' },
          'A centralized platform for Stellar workshops, hackathons, meetups, webinars, and community events.'
        ),
        h(
          'div',
          { className: 'mt-10 flex flex-col items-center justify-center gap-4 sm:flex-row' },
          h(
            'a',
            {
              href: '#events',
              className:
                'w-full rounded-full bg-gradient-to-r from-cyan-300 to-blue-500 px-8 py-4 text-center text-sm font-bold text-slate-950 shadow-glow transition hover:-translate-y-1 hover:shadow-cyan-500/30 sm:w-auto',
            },
            'Explore Events'
          ),
          h(
            'a',
            {
              href: '#host',
              className:
                'w-full rounded-full border border-white/15 bg-white/5 px-8 py-4 text-center text-sm font-bold text-white backdrop-blur transition hover:-translate-y-1 hover:border-cyan-200/50 hover:bg-white/10 sm:w-auto',
            },
            'Host an Event'
          )
        )
      )
    ),
    h(
      'section',
      { className: 'px-6 py-20 lg:px-8' },
      h(
        'div',
        { className: 'mx-auto max-w-7xl' },
        h(
          'div',
          { className: 'max-w-2xl' },
          h('p', { className: 'text-sm font-semibold uppercase tracking-[0.3em] text-cyan-300' }, 'Event Categories'),
          h('h2', { className: 'mt-3 text-3xl font-bold tracking-tight sm:text-4xl' }, 'Explore every way to join the network')
        ),
        h(
          'div',
          { className: 'mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-4' },
          categories.map(({ icon, title, description }) =>
            h(
              'article',
              {
                key: title,
                className:
                  'group rounded-3xl border border-white/10 bg-white/[0.04] p-6 backdrop-blur transition duration-300 hover:-translate-y-2 hover:border-cyan-300/40 hover:bg-white/[0.07] hover:shadow-glow',
              },
              h(
                'div',
                {
                  className:
                    'mb-6 grid h-14 w-14 place-items-center rounded-2xl bg-gradient-to-br from-cyan-300/20 to-blue-500/20 text-cyan-200 transition group-hover:scale-110 group-hover:text-cyan-100',
                },
                h(Icon, { icon, className: 'h-7 w-7' })
              ),
              h('h3', { className: 'text-xl font-semibold' }, title),
              h('p', { className: 'mt-3 text-sm leading-6 text-slate-400' }, description)
            )
          )
        )
      )
    ),
    h(
      'section',
      { id: 'events', className: 'px-6 py-20 lg:px-8' },
      h(
        'div',
        { className: 'mx-auto max-w-7xl' },
        h(
          'div',
          { className: 'flex flex-col justify-between gap-4 md:flex-row md:items-end' },
          h(
            'div',
            null,
            h('p', { className: 'text-sm font-semibold uppercase tracking-[0.3em] text-cyan-300' }, 'Featured Events'),
            h('h2', { className: 'mt-3 text-3xl font-bold tracking-tight sm:text-4xl' }, 'Upcoming opportunities to connect')
          )
        ),
        h(
          'div',
          { className: 'mt-10 grid gap-6 lg:grid-cols-3' },
          featuredEvents.map((event) =>
            h(
              'article',
              {
                key: event.name,
                className:
                  'rounded-3xl border border-white/10 bg-slate-900/70 p-6 shadow-2xl shadow-slate-950/40 transition duration-300 hover:-translate-y-2 hover:border-blue-300/40 hover:bg-slate-900',
              },
              h('div', { className: 'mb-6 h-2 w-24 rounded-full bg-gradient-to-r from-cyan-300 to-blue-500' }),
              h('h3', { className: 'text-2xl font-bold' }, event.name),
              h(
                'div',
                { className: 'mt-5 space-y-2 text-sm text-slate-300' },
                h('p', null, event.date),
                h('p', null, event.location)
              ),
              h('p', { className: 'mt-5 min-h-24 text-sm leading-6 text-slate-400' }, event.description),
              h(
                'button',
                {
                  className:
                    'mt-6 w-full rounded-full border border-cyan-300/30 bg-cyan-300/10 px-5 py-3 text-sm font-bold text-cyan-100 transition hover:border-cyan-200 hover:bg-cyan-300/20',
                },
                'Register'
              )
            )
          )
        )
      )
    ),
    h(
      'section',
      { id: 'host', className: 'px-6 py-20 lg:px-8' },
      h(
        'div',
        {
          className:
            'mx-auto grid max-w-7xl gap-6 rounded-[2rem] border border-white/10 bg-gradient-to-r from-cyan-300/10 via-blue-500/10 to-violet-500/10 p-8 backdrop-blur md:grid-cols-3 md:p-12',
        },
        stats.map((stat) =>
          h(
            'div',
            { key: stat.label, className: 'text-center' },
            h('p', { className: 'text-4xl font-black tracking-tight text-white sm:text-5xl' }, stat.value),
            h('p', { className: 'mt-3 text-sm font-medium uppercase tracking-[0.2em] text-slate-300' }, stat.label)
          )
        )
      )
    )
  );
}

ReactDOM.createRoot(document.getElementById('root')).render(h(App));
