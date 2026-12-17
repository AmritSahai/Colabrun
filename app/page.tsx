import SiteInteractions from "@/components/SiteInteractions";

export default function Home() {
  return (
    <>
      <SiteInteractions />
      <div className="progress" id="progress"></div>

      <nav id="nav">
        <div className="wrap">
          <a href="#top" className="brand">
            <span className="mark">
              <span></span>
              <span></span>
            </span>
            ColabRun
          </a>
          <div className="navlinks">
            <a href="#capabilities">Capabilities</a>
            <a href="#model">The model</a>
            <a href="#clients">For clients</a>
            <a href="#talent">For talent</a>
          </div>
          <div className="navactions">
            <a href="#contact" className="btn btn-line nav-demo">
              Demo <span className="ar">↗</span>
            </a>
            <a href="#contact" className="btn btn-dark">
              Contact us
            </a>
          </div>
        </div>
      </nav>

      <header className="hero" id="top">
        <div className="hero-bg"></div>
        <div className="mesh">
          <span className="blob b1"></span>
          <span className="blob b2"></span>
          <span className="blob b3"></span>
        </div>
        <div className="hero-grain"></div>

        <div className="hero-top">
          <div className="wrap">
            <span className="chip reveal-h d1">01 — Software engineering, reimagined</span>
          </div>
        </div>

        <div className="wrap">
          <div className="hero-inner">
            <h1 className="hero-title">
              <span className="reveal-h d2">Human expertise</span>
              <br />
              <span className="reveal-h d2">and AI agents,</span>
              <br />
              <span className="l2 reveal-h d3">running as one team.</span>
            </h1>
            <p className="hero-sub reveal-h d4">
              <span className="s1">
                Resolve the gap between the talent you need and the talent you can
                find.
              </span>
              <span className="s2">
                Rock-star engineers, amplified by autonomous agents — concept to
                market, faster and with less risk.
              </span>
            </p>
            <div className="hero-actions reveal-h d4">
              <a href="#contact" className="btn btn-dark">
                Hire a team <span className="ar">↗</span>
              </a>
              <a href="#capabilities" className="btn btn-line">
                See how it works
              </a>
            </div>
          </div>
        </div>
      </header>

      {/* stats */}
      <section className="stats" style={{ padding: 0 }} aria-label="How we show up">
        <div className="wrap">
          <span className="label stats-label">How we show up</span>
          <div className="stat">
            <b>10–20×</b>
            <span>Productivity per engagement</span>
          </div>
          <div className="stat">
            <b>5</b>
            <span>Disciplines, one lifecycle</span>
          </div>
          <div className="stat">
            <b>1</b>
            <span>Accountable team</span>
          </div>
          <div className="stat">
            <b>Zero</b>
            <span>Bench, bureaucracy, margin games</span>
          </div>
        </div>
      </section>

      {/* capabilities */}
      <section id="capabilities">
        <div className="wrap">
          <div className="sec-head">
            <div className="eyebrow">
              <span className="idx">02</span>
              <span className="label">What we do</span>
            </div>
            <h2 className="sec-title">
              Five ways agents change the work,{" "}
              <span className="dim">across the whole lifecycle.</span>
            </h2>
            <p className="sec-lede">
              Right agents, right autonomous solutions, right efficiency — from the
              first line of code to the operations that keep it running.
            </p>
          </div>

          <div className="cap-layout">
            <div className="cap-list" role="tablist" aria-label="Capabilities">
              <button
                className="cap-item"
                role="tab"
                aria-selected="true"
                aria-controls="pane-0"
                data-i="0"
              >
                <span className="bar"></span>
                <span className="num">01</span>Software Engineering
              </button>
              <button
                className="cap-item"
                role="tab"
                aria-selected="false"
                aria-controls="pane-1"
                data-i="1"
              >
                <span className="bar"></span>
                <span className="num">02</span>Data &amp; Insights
              </button>
              <button
                className="cap-item"
                role="tab"
                aria-selected="false"
                aria-controls="pane-2"
                data-i="2"
              >
                <span className="bar"></span>
                <span className="num">03</span>Experience
              </button>
              <button
                className="cap-item"
                role="tab"
                aria-selected="false"
                aria-controls="pane-3"
                data-i="3"
              >
                <span className="bar"></span>
                <span className="num">04</span>Quality Engineering
              </button>
              <button
                className="cap-item"
                role="tab"
                aria-selected="false"
                aria-controls="pane-4"
                data-i="4"
              >
                <span className="bar"></span>
                <span className="num">05</span>Operations
              </button>
            </div>

            <div className="cap-panel">
              <div className="cap-pane active" id="pane-0" role="tabpanel">
                <div className="pane-top">
                  <span className="num">01</span>
                  <h3>Software Engineering</h3>
                </div>
                <div className="cap-rights">
                  <span>Right agents</span>
                  <span>Right autonomous solutions</span>
                  <span>Right efficiency</span>
                </div>
                <ul className="cap-outcomes">
                  <li>
                    <span className="dot">+</span>Rethink how software is designed,
                    built and deployed with AI in the loop.
                  </li>
                  <li>
                    <span className="dot">+</span>Move from concept to market faster,
                    at lower risk.
                  </li>
                  <li>
                    <span className="dot">+</span>Streamline the processes around
                    delivery, not just the code.
                  </li>
                  <li>
                    <span className="dot">+</span>Strengthen compliance and security as
                    the work moves.
                  </li>
                  <li>
                    <span className="dot">+</span>Improve the outcomes the business
                    actually measures.
                  </li>
                </ul>
              </div>
              <div className="cap-pane" id="pane-1" role="tabpanel">
                <div className="pane-top">
                  <span className="num">02</span>
                  <h3>Data &amp; Insights</h3>
                </div>
                <div className="cap-rights">
                  <span>Right data access</span>
                  <span>Right cloud strategy</span>
                  <span>AI-driven execution</span>
                </div>
                <ul className="cap-outcomes">
                  <li>
                    <span className="dot">+</span>Lead with architecture, governance and
                    intent — not tooling.
                  </li>
                  <li>
                    <span className="dot">+</span>Rebuild the data management lifecycle
                    around how decisions get made.
                  </li>
                  <li>
                    <span className="dot">+</span>Make decision-making more accurate and
                    more defensible.
                  </li>
                  <li>
                    <span className="dot">+</span>Transform the customer experience on
                    top of trustworthy data.
                  </li>
                  <li>
                    <span className="dot">+</span>Turn insight into revenue growth.
                  </li>
                </ul>
              </div>
              <div className="cap-pane" id="pane-2" role="tabpanel">
                <div className="pane-top">
                  <span className="num">03</span>
                  <h3>Experience</h3>
                </div>
                <div className="cap-rights">
                  <span>Human + AI collaboration</span>
                  <span>A customized playbook</span>
                  <span>Value discovery</span>
                </div>
                <ul className="cap-outcomes">
                  <li>
                    <span className="dot">+</span>Drive customer delight and measurable
                    business impact together.
                  </li>
                  <li>
                    <span className="dot">+</span>Pair human-centric design with agentic
                    solutions.
                  </li>
                  <li>
                    <span className="dot">+</span>Help agentic systems operate
                    effectively in the real world.
                  </li>
                  <li>
                    <span className="dot">+</span>Build experiences that adapt in real
                    time.
                  </li>
                  <li>
                    <span className="dot">+</span>Amplify what makes the experience
                    differentiated.
                  </li>
                </ul>
              </div>
              <div className="cap-pane" id="pane-3" role="tabpanel">
                <div className="pane-top">
                  <span className="num">04</span>
                  <h3>Quality Engineering &amp; Operations</h3>
                </div>
                <div className="cap-rights">
                  <span>Simplify early development</span>
                  <span>Trust through QE</span>
                  <span>Validate standards</span>
                </div>
                <ul className="cap-outcomes">
                  <li>
                    <span className="dot">+</span>Embed AI into quality processes for
                    quality, speed and innovation.
                  </li>
                  <li>
                    <span className="dot">+</span>Let agents find and fix issues before
                    users ever feel them.
                  </li>
                  <li>
                    <span className="dot">+</span>Improve availability, reliability,
                    performance and security.
                  </li>
                  <li>
                    <span className="dot">+</span>Make the QE function faster, smarter
                    and more efficient.
                  </li>
                  <li>
                    <span className="dot">+</span>Give business and IT leaders
                    transparency and velocity.
                  </li>
                </ul>
              </div>
              <div className="cap-pane" id="pane-4" role="tabpanel">
                <div className="pane-top">
                  <span className="num">05</span>
                  <h3>Operations</h3>
                </div>
                <div className="cap-rights">
                  <span>The new growth engine</span>
                  <span>Predictive resilience</span>
                  <span>Humans in control</span>
                </div>
                <ul className="cap-outcomes">
                  <li>
                    <span className="dot">+</span>Reduce repetitive work so people spend
                    time where it counts.
                  </li>
                  <li>
                    <span className="dot">+</span>Improve consistency across everything
                    that runs.
                  </li>
                  <li>
                    <span className="dot">+</span>Free teams to focus on high-value
                    challenges.
                  </li>
                  <li>
                    <span className="dot">+</span>Prevent failures — less downtime, less
                    revenue lost.
                  </li>
                  <li>
                    <span className="dot">+</span>Improve ROI and lasting business
                    impact.
                  </li>
                </ul>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* model */}
      <section className="model" id="model">
        <div className="wrap">
          <div
            className="sec-head"
            style={{ maxWidth: "none", marginBottom: 38 }}
          >
            <div className="eyebrow">
              <span className="idx">03</span>
              <span className="label">The ColabRun model</span>
            </div>
            <p className="model-quote">
              We collaborate with clients and candidates to realize the full
              potential of what each one expects — and{" "}
              <u>cut out the overhead in between.</u>
            </p>
            <p className="model-note">
              No bench politics. No margin games. No bureaucracy standing between
              the people and the work.
            </p>
          </div>

          <div className="split">
            <span className="seam" aria-hidden="true"></span>
            <div className="side clients">
              <span className="label">For clients</span>
              <div className="side-head">
                You need a rock star at a fair price — and 10×, 20× productivity,
                not a stack of résumés.
              </div>
              <p>
                You get people who understand your industry, own the outcome,
                communicate like leaders, and bring agents that do the heavy
                lifting. One team, accountable from first conversation to delivery.
              </p>
              <a href="#clients" className="btn btn-line">
                What clients get
              </a>
            </div>
            <div className="side talent">
              <span className="label">For talent</span>
              <div className="side-head">
                You deserve to be paid for impact, not billable hours — and to own
                where your career goes.
              </div>
              <p>
                Market compensation, real ownership, and a share in the value you
                create. You&apos;re deployed on work that matters and recognized for
                the result — not measured against a utilization target.
              </p>
              <a href="#talent" className="btn btn-line">
                What talent gets
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* clients */}
      <section id="clients">
        <div className="wrap">
          <div className="sec-head">
            <div className="eyebrow">
              <span className="idx">04</span>
              <span className="label">For clients</span>
            </div>
            <h2 className="sec-title">What you actually want to see.</h2>
            <p className="sec-lede">
              Technical skill is table stakes. These are the traits that separate a
              hire you chase from one who owns the outcome — ranked the way clients
              rank them.
            </p>
          </div>
          <div className="rank" id="rank">
            <div className="rank-row">
              <span className="rank-n">01</span>
              <div className="rank-body">
                <strong>Ownership</strong>
                <span>Don&apos;t wait to be chased. Own the outcome end to end.</span>
              </div>
            </div>
            <div className="rank-row">
              <span className="rank-n">02</span>
              <div className="rank-body">
                <strong>Communication</strong>
                <span>
                  Clear, concise, executive-ready — technical problems translated
                  into business terms.
                </span>
              </div>
            </div>
            <div className="rank-row">
              <span className="rank-n">03</span>
              <div className="rank-body">
                <strong>Problem-solving</strong>
                <span>
                  Diagnose root causes and propose solutions, not just report
                  symptoms.
                </span>
              </div>
            </div>
            <div className="rank-row">
              <span className="rank-n">04</span>
              <div className="rank-body">
                <strong>Technical depth</strong>
                <span>
                  Hands-on competence and sound judgment — the confidence to
                  decide.
                </span>
              </div>
            </div>
            <div className="rank-row">
              <span className="rank-n">05</span>
              <div className="rank-body">
                <strong>Business acumen</strong>
                <span>
                  Understand why the work matters to revenue, risk and priorities.
                </span>
              </div>
            </div>
            <div className="rank-row">
              <span className="rank-n">06</span>
              <div className="rank-body">
                <strong>Proactivity</strong>
                <span>
                  Anticipate risks, dependencies and opportunities before they land.
                </span>
              </div>
            </div>
            <div className="rank-row">
              <span className="rank-n">07</span>
              <div className="rank-body">
                <strong>Reliability</strong>
                <span>Do what you promise, when you promise it.</span>
              </div>
            </div>
            <div className="rank-row">
              <span className="rank-n">08</span>
              <div className="rank-body">
                <strong>Independence</strong>
                <span>Operate with minimal supervision and direction.</span>
              </div>
            </div>
            <div className="rank-row">
              <span className="rank-n">09</span>
              <div className="rank-body">
                <strong>Collaboration</strong>
                <span>Work well with your people, vendors and distributed teams.</span>
              </div>
            </div>
            <div className="rank-row">
              <span className="rank-n">10</span>
              <div className="rank-body">
                <strong>Adaptability</strong>
                <span>
                  Learn new technologies, environments and priorities quickly.
                </span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* talent */}
      <section className="talent-sec" id="talent">
        <div className="wrap">
          <div className="sec-head">
            <div className="eyebrow">
              <span className="idx">05</span>
              <span className="label">For talent</span>
            </div>
            <h2 className="sec-title">
              Measured by impact, <span className="dim">not billable hours.</span>
            </h2>
            <p className="sec-lede">
              The traditional IT service deal squeezes compensation to protect
              margins. We rebuilt it so the people who create the value share in it.
            </p>
          </div>

          <div className="offer-grid">
            <div className="offer-card">
              <span className="edge"></span>
              <div className="tier">Baseline</div>
              <h3>Market rate card</h3>
              <p>
                Paid at what the market actually pays for your capability — not
                trimmed to defend someone else&apos;s margin.
              </p>
            </div>
            <div className="offer-card">
              <span className="edge"></span>
              <div className="tier">Short term · annual</div>
              <h3>Deal equity sharing</h3>
              <p>
                Share in the value of the engagements you deliver, settled year by
                year as the work lands.
              </p>
            </div>
            <div className="offer-card">
              <span className="edge"></span>
              <div className="tier">Long term · multi-year</div>
              <h3>Profit incentive</h3>
              <p>
                A stake in the business you help build over time — because careers
                compound, and so should the upside.
              </p>
            </div>
          </div>

          <div className="reframe">
            <span className="label">
              The things you were told to accept — and what replaces them
            </span>
            <div className="reframe-grid">
              <div className="reframe-row">
                <span className="old">&quot;My value is my billable hours.&quot;</span>
                <span className="arrow">→</span>
                <span className="new">Valued by the impact you create.</span>
              </div>
              <div className="reframe-row">
                <span className="old">
                  &quot;Checkbox training, no real project.&quot;
                </span>
                <span className="arrow">→</span>
                <span className="new">Deployed on work that uses the skill.</span>
              </div>
              <div className="reframe-row">
                <span className="old">
                  &quot;If I&apos;m not billable, I&apos;m a liability.&quot;
                </span>
                <span className="arrow">→</span>
                <span className="new">A career path, not a bench.</span>
              </div>
              <div className="reframe-row">
                <span className="old">&quot;Two managers, no autonomy.&quot;</span>
                <span className="arrow">→</span>
                <span className="new">
                  Freedom and control over what you deliver.
                </span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* cta */}
      <section className="cta" id="contact">
        <div className="cta-bg"></div>
        <div className="hero-grain"></div>
        <div className="wrap">
          <div className="eyebrow">
            <span className="idx">06</span>
            <span className="label">Start a conversation</span>
          </div>
          <h2>
            Easy to work with. <span className="dim">Hard to beat on outcomes.</span>
          </h2>
          <p>
            Tell us whether you&apos;re building a team or joining one — and
            we&apos;ll take it from there.
          </p>
          <div className="cta-actions">
            <a
              href="mailto:hello@colabrun.com?subject=Hiring%20a%20team"
              className="btn btn-dark"
            >
              Hire a team <span className="ar">↗</span>
            </a>
            <a
              href="mailto:talent@colabrun.com?subject=Joining%20ColabRun"
              className="btn btn-line"
            >
              Join as talent
            </a>
          </div>
        </div>
      </section>

      <footer>
        <div className="wrap">
          <a href="#top" className="brand">
            <span className="mark">
              <span></span>
              <span></span>
            </span>
            ColabRun
          </a>
          <div className="foot-links">
            <a href="#capabilities">Capabilities</a>
            <a href="#model">The model</a>
            <a href="#clients">For clients</a>
            <a href="#talent">For talent</a>
            <a href="#contact">Contact</a>
          </div>
          <div className="legal">
            <span>© 2026 ColabRun</span>
            <span>Human expertise and AI agents, running together.</span>
          </div>
        </div>
      </footer>
    </>
  );
}
