import './Chart.css';

function Chart({ data }) {
  const total = data.todo + data.inprogress + data.done;
  
  if (total === 0) {
    return <div className="chart-empty">No tasks yet</div>;
  }

  const todoPercent = (data.todo / total) * 100;
  const inprogressPercent = (data.inprogress / total) * 100;
  const donePercent = (data.done / total) * 100;

  return (
    <div className="chart">
      <div className="chart-bars">
        <div className="chart-bar">
          <div className="bar-label">To Do</div>
          <div className="bar-container">
            <div 
              className="bar-fill todo" 
              style={{ width: `${todoPercent}%` }}
            />
          </div>
          <div className="bar-value">{data.todo}</div>
        </div>
        
        <div className="chart-bar">
          <div className="bar-label">In Progress</div>
          <div className="bar-container">
            <div 
              className="bar-fill inprogress" 
              style={{ width: `${inprogressPercent}%` }}
            />
          </div>
          <div className="bar-value">{data.inprogress}</div>
        </div>
        
        <div className="chart-bar">
          <div className="bar-label">Done</div>
          <div className="bar-container">
            <div 
              className="bar-fill done" 
              style={{ width: `${donePercent}%` }}
            />
          </div>
          <div className="bar-value">{data.done}</div>
        </div>
      </div>
    </div>
  );
}

export default Chart;
