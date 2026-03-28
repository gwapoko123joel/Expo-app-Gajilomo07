

export default function ActivityLog() {
  return (
    <>
      <div className="page-header">
        <div>
          <div className="page-title">Activity log</div>
          <div className="page-sub">All user actions &middot; last 24 hours</div>
        </div>
        <button className="btn">Export log</button>
      </div>

      <div className="grid2">
        <div className="card">
          <div className="card-title">User actions</div>
          
          <div className="log-row">
            <div className="log-dot" style={{ background: '#639922' }}></div>
            <div>
              <div className="log-action"><span className="log-user">Maria R.</span> submitted vital record for Lourdes D.</div>
              <div className="log-time">09:14 today</div>
            </div>
          </div>
          <div className="log-row">
            <div className="log-dot" style={{ background: '#E24B4A' }}></div>
            <div>
              <div className="log-action">Alert triggered &mdash; BP threshold exceeded for <span className="log-user">Lourdes D.</span></div>
              <div className="log-time">09:14 today</div>
            </div>
          </div>
          <div className="log-row">
            <div className="log-dot" style={{ background: '#639922' }}></div>
            <div>
              <div className="log-action"><span className="log-user">Maria R.</span> uploaded status image for Lourdes D.</div>
              <div className="log-time">09:10 today</div>
            </div>
          </div>
          <div className="log-row">
            <div className="log-dot" style={{ background: '#639922' }}></div>
            <div>
              <div className="log-action"><span className="log-user">Maria R.</span> submitted vital record for Elena B.</div>
              <div className="log-time">08:00 today</div>
            </div>
          </div>
          <div className="log-row">
            <div className="log-dot" style={{ background: '#185FA5' }}></div>
            <div>
              <div className="log-action"><span className="log-user">Maria R.</span> logged in via access ID CGR-2024-0042</div>
              <div className="log-time">06:45 today</div>
            </div>
          </div>
          <div className="log-row">
            <div className="log-dot" style={{ background: '#639922' }}></div>
            <div>
              <div className="log-action"><span className="log-user">Maria R.</span> generated weekly PDF report for Jose R.</div>
              <div className="log-time">06:30 today</div>
            </div>
          </div>
        </div>

        <div className="card">
          <div className="card-title">Patient history changes</div>
          <div className="log-row">
            <div className="log-dot" style={{ background: '#BA7517' }}></div>
            <div>
              <div className="log-action">Medical condition updated &mdash; <span className="log-user">Lourdes D.</span></div>
              <div className="log-time">Mar 13 &middot; 15:22</div>
            </div>
          </div>
          <div className="log-row">
            <div className="log-dot" style={{ background: '#BA7517' }}></div>
            <div>
              <div className="log-action">Emergency contact changed &mdash; <span className="log-user">Jose R.</span></div>
              <div className="log-time">Mar 12 &middot; 09:10</div>
            </div>
          </div>
          <div className="log-row">
            <div className="log-dot" style={{ background: '#BA7517' }}></div>
            <div>
              <div className="log-action">Address updated &mdash; <span className="log-user">Elena B.</span></div>
              <div className="log-time">Mar 11 &middot; 11:00</div>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}
