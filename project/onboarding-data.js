// Shared data + logic for the three anonymous-onboarding prototypes (Guided, Chat, Browse).
(function () {
  const money = n => '$' + Math.round(n).toLocaleString('en-US');
  const k = n => '$' + Math.round(n / 1000) + 'K';
  const uns = id => 'https://images.unsplash.com/photo-' + id + '?w=400&q=75&auto=format&fit=crop';
  const IST_LICENSED = '1222625117,1415886887,1421422160,1449713294,174764619,174767378,1756140433,1798297610,2110510132,2139010213,2186896400,2187734607,579409628,856794670,2172316146,1367773801,1332179910'.split(','); // licensed, served from assets/photos/istock
  const ist = (id, slug) => IST_LICENSED.includes(String(id)) ? 'assets/photos/istock/istock-' + id + '.webp' : 'https://media.istockphoto.com/id/' + id + '/photo/' + slug + '.jpg';
  const ease = 'transition:background .2s cubic-bezier(.2,.6,.2,1), border-color .2s cubic-bezier(.2,.6,.2,1), color .2s cubic-bezier(.2,.6,.2,1);';

  const STEPS = [
    { id:'goal',    group:'About you',    q:'What brings you here?', help:'Pick the one that fits best. You can change it later.', photo:ist(2110510132,'young-family-enjoying-in-sunny-day') },
    { id:'where',   group:'About you',    q:'Where are you looking, and when?', help:'We guessed Jacksonville from your location. Change it if you\u2019re moving.', photo:ist(1415886887,'freshly-painted-craftsman-bungalow-house') },
    { id:'pay',     group:'About you',    q:'What monthly payment would feel comfortable?', help:'Include everything: mortgage, taxes and insurance. If you rent now, your rent is a good place to start.', photo:ist(579409628,'american-craftsman-house-exterior-cozy-covered-porch-with-white-columns') },
    { id:'money',   group:'About you',    q:'Roughly what do you earn and have saved?', help:'Ranges are fine, and this step is optional. It helps check that the payment fits your budget.', photo:ist(1421422160,'interior-of-living-room') },
    { id:'credit',  group:'About you',    q:'How would you describe your credit?', help:'Your best guess is fine. We never pull your credit here.', photo:ist(1367773801,'beautiful-craftsman-bungalow-home-in-los-angeles-california') },
    { id:'fin',     group:'About you',    q:'Do any of these apply to you?', help:'They can unlock $0 down or lower payments. Pick any that apply.', photo:ist(174767378,'suburban-family-home') },
    { id:'musts',   group:'About you',    q:'What does your next home need?', help:'Pick your must-haves. HOMAi uses them to rank homes for you.', photo:ist(1332179910,'a-front-view-of-an-acadian-renovated-home-with-columns-sidewalks-and-a-colorful') },
    { id:'results', group:'Your results', q:'Here\u2019s what\u2019s possible for you.', help:'An estimate from your answers and today\u2019s rates. A loan officer turns it into a real number.', photo:ist(1165153574,'typical-white-urban-bungalow-logan-utah') },
    { id:'account', group:'Save',         q:'Save your results.', help:'Create a free account to keep your answers, homes and team in one place.', photo:ist(2110510132,'young-family-enjoying-in-sunny-day') },
    { id:'agent',   group:'Your team',    q:'Pick a local agent to have in your corner.', help:'All three work your area and price range. Say hi before you decide, and switch anytime.', photo:ist(579409628,'american-craftsman-house-exterior-cozy-covered-porch-with-white-columns') },
    { id:'lo',      group:'Your team',    q:'And a loan officer to confirm your numbers.', help:'They turn this estimate into a pre-approval and check the programs you may qualify for.', photo:ist(1421422160,'interior-of-living-room') },
    { id:'homai',   group:'HOMAi',        q:'Meet HOMAi, your home-buying sidekick.', help:'Ask anything, anytime. Here\u2019s what HOMAi does for you.', photo:ist(1415886887,'freshly-painted-craftsman-bungalow-house') },
    { id:'notif',   group:'HOMAi',        q:'How should we keep you posted?', help:'Change these anytime in settings.', photo:ist(1332179910,'a-front-view-of-an-acadian-renovated-home-with-columns-sidewalks-and-a-colorful') },
    { id:'finish',  group:'Done',         q:'You\u2019re all set.', help:'Your homes, numbers and team are ready.', photo:ist(2110510132,'young-family-enjoying-in-sunny-day') }
  ];
  const GOALS = [
    { id:'buy',  icon:'key',      t:'Buy a home',          s:'First home or your next one' },
    { id:'sell', icon:'sell',     t:'Sell my home',        s:'See what it\u2019s worth today' },
    { id:'both', icon:'sync_alt', t:'Buy and sell',        s:'Move up, downsize or relocate' },
    { id:'own',  icon:'home',     t:'I own, just curious', s:'Equity, value and refinancing' }
  ];
  const WHEN = ['As soon as I can', 'Within 6 months', '6 to 12 months', 'Just exploring'];
  const AREAS = ['Jacksonville', 'Riverside', 'Springfield', 'Arlington', 'Westside', 'Murray Hill'];
  const INCOME = [['u50','Under $50K',42000],['50','$50K–$75K',62000],['75','$75K–$100K',87000],['100','$100K–$150K',122000],['150','$150K+',170000],['skip','Prefer not to say',0]];
  const SAVINGS = [['u5','Under $5K'],['5','$5K–$15K'],['15','$15K–$40K'],['40','$40K+'],['skip','Prefer not to say']];
  const CREDIT = [
    { id:'exc', t:'Excellent', s:'740 or higher' }, { id:'good', t:'Good', s:'680 to 739' },
    { id:'fair', t:'Fair', s:'620 to 679' }, { id:'build', t:'Still building', s:'Under 620' }, { id:'unsure', t:'Not sure', s:'That\u2019s completely fine' }
  ];
  const FIN = [
    { id:'mil', icon:'military_tech', t:'I\u2019ve served in the military' },
    { id:'first', icon:'key', t:'I haven\u2019t owned a home in 3 years' },
    { id:'hero', icon:'badge', t:'Teacher, nurse or first responder' },
    { id:'rural', icon:'park', t:'Open to areas outside the city' },
    { id:'none', icon:'block', t:'None of these' }
  ];
  const MUSTS = [
    { id:'beds3', icon:'bed', t:'3+ bedrooms' }, { id:'yard', icon:'yard', t:'Fenced yard' }, { id:'garage', icon:'garage', t:'Garage' },
    { id:'office', icon:'desk', t:'Home office' }, { id:'commute', icon:'commute', t:'Short commute' }, { id:'schools', icon:'school', t:'Good schools' },
    { id:'walk', icon:'directions_walk', t:'Walkable' }, { id:'pets', icon:'pets', t:'Pet friendly' }
  ];
  const AGENTS = [
    { id:'dana', name:'Dana Whitfield', first:'Dana', firm:'First Coast Realty Partners', area:'Springfield, Murray Hill', note:'First-time buyers · English, Spanish', lic:'FL SL3409921', photo:uns('1573497019940-1c28c88b4f3e') },
    { id:'andre', name:'Andre Coleman', first:'Andre', firm:'Riverbend Properties', area:'Arlington, Westside', note:'VA and USDA homes · replies within the hour', lic:'FL SL3387410', photo:uns('1500648767791-00dcc994a43e') },
    { id:'priya', name:'Priya Natarajan', first:'Priya', firm:'Coastal Key Realty', area:'Riverside, San Marco', note:'Condos and townhomes · English, Tamil', lic:'FL SL3412207', photo:uns('1494790108377-be9c29b29330') }
  ];
  const LOS = [
    { id:'marcus', name:'Marcus Hale', first:'Marcus', firm:'First Coast Home Lending', area:'Works with Dana often', note:'FHA, VA and Hometown Heroes', lic:'NMLS 1840275', photo:uns('1507003211169-0a1dd7228f2d') },
    { id:'elena', name:'Elena Ruiz', first:'Elena', firm:'Riverside Mortgage Co.', area:'Jacksonville and St. Johns', note:'First-time buyers · English, Spanish', lic:'NMLS 2017783', photo:uns('1438761681033-6461ffad8d80') }
  ];
  const HOMES = [
    { id:'h1', pay:2190, price:268000, specs:'3 bd · 2 ba · 1,410 sqft', hood:'Springfield', status:'Active', court:'Listing courtesy of Coastal Key Realty', tags:['hh','fha'], must:['beds3','yard','walk'], photo:ist(1415886887,'freshly-painted-craftsman-bungalow-house') },
    { id:'h2', pay:2310, price:289000, specs:'3 bd · 2 ba · 1,545 sqft', hood:'Murray Hill', status:'Active', court:'Listing courtesy of Riverbend Properties', tags:['fha','va'], must:['beds3','yard','garage'], photo:ist(579409628,'american-craftsman-house-exterior-cozy-covered-porch-with-white-columns') },
    { id:'h3', pay:2050, price:255000, specs:'3 bd · 2 ba · 1,380 sqft', hood:'Arlington', status:'Pending', court:'Listing courtesy of Duval Home Group', tags:['va'], must:['beds3','yard','garage','pets'], photo:ist(174767378,'suburban-family-home') },
    { id:'h4', pay:1960, price:242500, specs:'3 bd · 2 ba · 1,300 sqft', hood:'Westside', status:'Active', court:'Listing courtesy of Coastal Key Realty', tags:['usda','fha'], must:['beds3','yard','pets'], photo:ist(1165153574,'typical-white-urban-bungalow-logan-utah') },
    { id:'h5', pay:2140, price:228000, specs:'2 bd · 2 ba · 1,105 sqft', hood:'Riverside', status:'Active', court:'Listing courtesy of Duval Home Group', tags:['fha','hh'], must:['walk','commute'], photo:ist(1367773801,'beautiful-craftsman-bungalow-home-in-los-angeles-california') },
    { id:'h6', pay:2280, price:279000, specs:'3 bd · 2 ba · 1,480 sqft', hood:'Lakeshore', status:'Active', court:'Listing courtesy of Coastal Key Realty', tags:['hh','va'], must:['beds3','office','schools'], photo:ist(1332179910,'a-front-view-of-an-acadian-renovated-home-with-columns-sidewalks-and-a-colorful') },
    { id:'h7', pay:2480, price:312000, specs:'4 bd · 2 ba · 1,760 sqft', hood:'Lakeshore', status:'Active', court:'Listing courtesy of Coastal Key Realty', tags:['va','fha'], must:['beds3','office','yard','garage'], photo:ist(1367774907,'beautiful-craftsman-bungalow-home-in-los-angeles-california') },
    { id:'h8', pay:3120, price:398000, specs:'4 bd · 2.5 ba · 2,240 sqft', hood:'North Jacksonville', status:'Active', court:'Listing courtesy of Riverbend Properties', tags:['va'], must:['beds3','office','garage','schools'], photo:ist(2175972607,'modern-luxury-home-with-geometric-driveway-and-sunset-sky') }
  ];
  const PROGRAMS = {
    va:   { icon:'military_tech', name:'VA loan, $0 down', sub:'No down payment and no monthly mortgage insurance for eligible veterans.' },
    fha:  { icon:'key', name:'FHA, 3.5% down', sub:'A lower down payment, with more flexible credit.' },
    hh:   { icon:'volunteer_activism', name:'Florida Hometown Heroes', sub:'Down payment help for eligible Florida workers and first-time buyers.' },
    usda: { icon:'park', name:'USDA, $0 down', sub:'No down payment in eligible areas outside the city, like parts of the Westside.' },
    conv: { icon:'percent', name:'Conventional, 3% down', sub:'First-time buyer option with strong credit.' }
  };
  const TAG_LABEL = { va:'VA $0 down', fha:'FHA 3.5% down', hh:'Hometown Heroes', usda:'USDA $0 down', conv:'3% down' };
  const NOTIF = [
    { id:'newHomes', icon:'home', t:'New homes that fit', s:'Daily digest' },
    { id:'price', icon:'trending_down', t:'Price drops on saved homes', s:'Right away' },
    { id:'msgs', icon:'forum', t:'Messages from your team', s:'Text and email' },
    { id:'rates', icon:'percent', t:'Rate changes that move your payment', s:'Weekly' }
  ];
  const HOMAI_CAN = [
    { icon:'payments', t:'Turns any home into a monthly payment', s:'Taxes, insurance and today\u2019s rate included.' },
    { icon:'quiz', t:'Answers money questions in plain English', s:'"What\u2019s PMI?" "Can I use my 401(k)?"' },
    { icon:'forum', t:'Passes messages to your team', s:'Ask HOMAi to set a tour or send a question to your loan officer.' },
    { icon:'notifications_active', t:'Watches the market for you', s:'Flags homes and rate changes worth your time.' }
  ];
  const DEFAULTS = { goal:null, area:'Jacksonville', when:null, pay:2200, income:null, savings:null, credit:null, fin:[], musts:[], account:null, name:'', email:'', agent:null, lo:null, notif:['newHomes','price','msgs'] };

  function programs(a) {
    const f = a.fin || [], out = [];
    if (f.includes('mil')) out.push('va');
    if (f.includes('first') || a.credit === 'fair' || a.credit === 'build') out.push('fha');
    if (f.includes('hero') || f.includes('first')) out.push('hh');
    if (f.includes('rural')) out.push('usda');
    if (f.includes('first') && (a.credit === 'exc' || a.credit === 'good')) out.push('conv');
    return out;
  }
  function calc(a) {
    const inc = (INCOME.find(x => x[0] === a.income) || [])[2] || 0;
    const maxPay = inc ? Math.round(inc / 12 * 0.36 / 10) * 10 : 0;
    const pay = maxPay && maxPay < a.pay ? maxPay : a.pay;
    const price = pay / 0.0073;
    const low = Math.round(price * 0.94 / 5000) * 5000, high = Math.round(price * 1.06 / 5000) * 5000;
    const progs = programs(a);
    const count = Math.round(40 + pay * 0.08) + progs.length * 14;
    return { pay, payText: money(pay), low, high, range: k(low) + ' – ' + k(high), count, capped: !!(maxPay && maxPay < a.pay), maxPay: money(maxPay), progs };
  }
  function homes(a) {
    const r = calc(a), progs = r.progs;
    return HOMES.map(h => {
      const tag = progs.find(p => h.tags.includes(p)) || (progs.includes('conv') ? 'conv' : null);
      const disc = tag === 'va' || tag === 'usda' ? 180 : tag === 'hh' ? 120 : 0;
      const pay = h.pay - disc;
      const mustHits = (a.musts || []).filter(m => h.must.includes(m)).length;
      return { ...h, payN: pay, payText: money(pay), priceText: money(h.price), fits: pay <= r.pay * 1.08, program: tag ? TAG_LABEL[tag] : '', hasProgram: !!tag, mustHits,
        statusColor: h.status === 'Pending' ? '#FFC01C' : '#66C770', bg: 'url("' + h.photo + '")' };
    }).sort((x, y) => (y.fits - x.fits) || (y.mustHits - x.mustHits) || (x.payN - y.payN));
  }
  function answerText(id, a) {
    const g = GOALS.find(x => x.id === a.goal);
    switch (id) {
      case 'goal': return g ? g.t : 'Skipped';
      case 'where': return a.area + (a.when ? ', ' + a.when.toLowerCase() : '');
      case 'pay': return 'About ' + money(a.pay) + ' a month';
      case 'money': { const i = INCOME.find(x => x[0] === a.income), s = SAVINGS.find(x => x[0] === a.savings); return [i && i[1], s && s[1] + ' saved'].filter(Boolean).join(' · ') || 'I\u2019ll skip this one'; }
      case 'credit': { const c = CREDIT.find(x => x.id === a.credit); return c ? c.t + (c.id !== 'unsure' ? ' (' + c.s + ')' : '') : 'Not sure'; }
      case 'fin': return (a.fin || []).length ? FIN.filter(x => a.fin.includes(x.id)).map(x => x.t).join(', ') : 'None of these';
      case 'musts': return (a.musts || []).length ? MUSTS.filter(x => a.musts.includes(x.id)).map(x => x.t).join(', ') : 'Nothing specific yet';
      case 'results': return 'Looks good';
      case 'account': return a.account ? 'Saved as ' + (a.email || (a.account === 'google' ? 'Google account' : 'Apple ID')) : 'Later';
      case 'agent': { const x = AGENTS.find(y => y.id === a.agent); return x ? 'Let\u2019s go with ' + x.first : 'I\u2019ll decide later'; }
      case 'lo': { const x = LOS.find(y => y.id === a.lo); return x ? x.first + ', please' : 'Later'; }
      case 'homai': return 'Got it';
      case 'notif': return (a.notif || []).length ? (a.notif.length + ' alert' + (a.notif.length > 1 ? 's' : '') + ' on') : 'No alerts for now';
      default: return '';
    }
  }

  const chip = on => 'min-height:44px; padding:0 16px; display:flex; align-items:center; gap:8px; border-radius:999px; cursor:pointer; font-family:\'Nunito Sans\'; font-size:14px; font-weight:700; box-sizing:border-box; ' + ease +
    (on ? 'background:#0063E9; color:#FFFFFF; border:1px solid #0063E9;' : 'background:#FFFFFF; color:#333333; border:1px solid #DDE3EC;');
  const card = on => 'display:flex; align-items:center; gap:14px; padding:14px 16px; border-radius:16px; cursor:pointer; box-sizing:border-box; min-height:64px; ' + ease +
    (on ? 'background:rgba(0,99,233,.06); border:2px solid #0063E9;' : 'background:#FFFFFF; border:2px solid #EEEEEE;');

  // Shared state helpers. `self` is the DCLogic instance; it must hold state.a and state.i.
  function common(self) {
    const s = self.state, a = s.a, i = s.i;
    const set = patch => self.setState(st => ({ a: { ...st.a, ...patch } }));
    const toggle = (key, id, exclusive) => self.setState(st => {
      let list = st.a[key] || [];
      if (id === exclusive) list = list.includes(id) ? [] : [id];
      else list = list.includes(id) ? list.filter(x => x !== id) : [...list.filter(x => x !== exclusive), id];
      return { a: { ...st.a, [key]: list } };
    });
    const step = STEPS[i], r = calc(a);
    const last = STEPS.length - 1;
    const canNext = step.id === 'goal' ? !!a.goal : step.id === 'account' ? !!a.account : true;
    const go = n => { self.setState({ i: Math.max(0, Math.min(last, n)) }); if (self.onStep) self.onStep(n); };
    const finish = () => { if (self.props.onDone) self.props.onDone(a, r); else self.setState({ i: 0, a: { ...DEFAULTS } }); };
    const skip = () => { if (self.props.onSkip) self.props.onSkip(a, r); else self.setState({ skipped: true }); };
    const is = {}; is[step.id] = true;
    const quizCount = 7, qPos = Math.min(i + 1, quizCount);
    const pct = Math.round(((i + 1) / STEPS.length) * 100);
    const pick = (key, val, auto) => () => { set({ [key]: val }); if (auto) setTimeout(() => go(i + 1), 220); };
    const person = (x, key) => { const on = a[key] === x.id; return { ...x, on, bg: 'url("' + x.photo + '")', cardStyle: card(on), check: on ? 'check_circle' : 'radio_button_unchecked', checkColor: on ? '#0063E9' : '#BABABA', pick: pick(key, x.id), sayHi: () => self.setState({ hi: x.first }) }; };
    return {
      ready: true, step, is, i, total: STEPS.length, pct, pctStyle: 'width:' + pct + '%; height:100%; border-radius:999px; background:linear-gradient(90deg,#1578FF,#00D6FF); transition:width .32s cubic-bezier(.2,.6,.2,1);',
      stepLabel: step.group === 'About you' ? 'Step ' + qPos + ' of ' + quizCount + ' · About you' : step.group,
      stepPhoto: 'url("' + step.photo + '")',
      canNext, nextLabel: step.id === 'finish' ? 'See my homes' : step.id === 'results' ? 'Save my results' : step.id === 'notif' ? 'Finish' : 'Continue',
      nextStyle: 'height:52px; padding:0 28px; display:flex; align-items:center; justify-content:center; gap:8px; border-radius:12px; font-family:\'Poppins\'; font-size:15px; font-weight:600; ' + ease + (canNext ? 'background:#0063E9; color:#FFFFFF; cursor:pointer;' : 'background:#EEEEEE; color:#BABABA; cursor:not-allowed;'),
      next: () => { if (!canNext) return; step.id === 'finish' ? finish() : go(i + 1); },
      back: () => go(i - 1), hasBack: i > 0 && step.id !== 'finish', skip, finish, goTo: go,
      showSkip: i < 7, showLater: step.id === 'agent' || step.id === 'lo',
      later: () => { set({ [step.id]: null }); go(i + 1); },
      goals: GOALS.map(g => ({ ...g, on: a.goal === g.id, cardStyle: card(a.goal === g.id), pick: pick('goal', g.id, true) })),
      areas: AREAS.map(t => ({ t, style: chip(a.area === t), pick: pick('area', t) })),
      whens: WHEN.map(t => ({ t, style: chip(a.when === t), pick: pick('when', t) })),
      payText: money(a.pay), pay: a.pay, onPay: e => set({ pay: +e.target.value }),
      payPresets: [['Under $1,800',1700],['About my rent',2080],['$2,400',2400],['$3,000',3000]].map(([t, v]) => ({ t, style: chip(a.pay === v), pick: pick('pay', v) })),
      incomes: INCOME.map(x => ({ t: x[1], style: chip(a.income === x[0]), pick: pick('income', x[0]) })),
      savings: SAVINGS.map(x => ({ t: x[1], style: chip(a.savings === x[0]), pick: pick('savings', x[0]) })),
      credits: CREDIT.map(c => ({ ...c, cardStyle: card(a.credit === c.id), check: a.credit === c.id ? 'check_circle' : 'radio_button_unchecked', checkColor: a.credit === c.id ? '#0063E9' : '#BABABA', pick: pick('credit', c.id, true) })),
      fins: FIN.map(f => { const on = (a.fin || []).includes(f.id); return { ...f, cardStyle: card(on), check: on ? 'check_box' : 'check_box_outline_blank', checkColor: on ? '#0063E9' : '#BABABA', pick: () => toggle('fin', f.id, 'none') }; }),
      musts: MUSTS.map(m => { const on = (a.musts || []).includes(m.id); return { ...m, style: chip(on), pick: () => toggle('musts', m.id) }; }),
      res: r, programs: r.progs.map(p => PROGRAMS[p]), hasPrograms: r.progs.length > 0, noPrograms: r.progs.length === 0,
      resCapped: r.capped, capNote: 'We lowered your target to ' + r.maxPay + '/mo so it stays near 36% of your income.',
      name: a.name, email: a.email, onName: e => set({ name: e.target.value }), onEmail: e => set({ email: e.target.value }),
      google: () => { set({ account: 'google', name: a.name || 'Jordan', email: a.email || 'jordan.reyes@gmail.com' }); setTimeout(() => go(i + 1), 250); },
      apple: () => { set({ account: 'apple', name: a.name || 'Jordan' }); setTimeout(() => go(i + 1), 250); },
      emailGo: () => { if (/.+@.+\..+/.test(a.email)) { set({ account: 'email' }); setTimeout(() => go(i + 1), 150); } },
      emailOk: /.+@.+\..+/.test(a.email || ''),
      agents: AGENTS.map(x => person(x, 'agent')), los: LOS.map(x => person(x, 'lo')),
      hi: s.hi, hiOpen: !!s.hi, closeHi: () => self.setState({ hi: null }),
      homaiCan: HOMAI_CAN,
      notifs: NOTIF.map(n => { const on = (a.notif || []).includes(n.id); return { ...n, cardStyle: card(on), toggleStyle: 'width:44px; height:26px; border-radius:999px; position:relative; flex:none; ' + ease + 'background:' + (on ? '#0063E9' : '#DDE3EC') + ';', knobStyle: 'position:absolute; top:3px; left:' + (on ? 21 : 3) + 'px; width:20px; height:20px; border-radius:999px; background:#FFFFFF; box-shadow:0 1px 2px rgba(0,0,0,.2); transition:left .2s cubic-bezier(.2,.6,.2,1);', pick: () => toggle('notif', n.id) }; }),
      firstName: a.name || 'there',
      agentName: (AGENTS.find(x => x.id === a.agent) || {}).first || '', loName: (LOS.find(x => x.id === a.lo) || {}).first || '',
      teamLine: [AGENTS.find(x => x.id === a.agent), LOS.find(x => x.id === a.lo)].filter(Boolean).map(x => x.first).join(' and ') || 'Your team',
      hasTeam: !!(a.agent || a.lo),
      summary: STEPS.slice(0, Math.min(i, 7)).filter(st => st.id !== 'goal' || a.goal).map(st => ({ id: st.id, t: answerText(st.id, a) })).filter(x => x.t && !['Skipped','I\u2019ll skip this one','Not sure','None of these','Nothing specific yet'].includes(x.t))
    };
  }

  window.AF_ONB = { STEPS, GOALS, AGENTS, LOS, HOMES, PROGRAMS, DEFAULTS, money, calc, homes, programs, answerText, common, chip, card };
})();
