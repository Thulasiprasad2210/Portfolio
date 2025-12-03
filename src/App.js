
import './App.css';

function App() {
  <h1>hello!</h1>
  return (
    <>
      <div>
        <center>
        <h2>WORKOUT SCHEDULE FOR A WEEK</h2>
        <table border="1" rules="all" cellPadding="20px" className='tb'>
          <thead>
            <tr>
              <th>Days</th>
              <th>Workouts</th>
            </tr>
          </thead>
          <tbody>
            <tr>
                <td>Monday</td>
                <td>Chest & Triceps</td>
            </tr>
            <tr>
                <td>Tuesday</td>
                <td>Lats & Biceps</td>
            </tr>
            <tr>
                <td>Wednesday</td>
                <td>Shoulder & Legs</td>
            </tr>
            <tr>
                <td>Thursday</td>
                <td>Triceps & Abs</td>
            </tr>
            <tr>
                <td>Friday</td>
                <td>Back & Shoulder</td>
            </tr>
            <tr>
                <td>Saturday</td>
                <td>Legs & Chest</td>
            </tr>
            <tr>
                <td>Sunday</td>
                <td>Rest Day</td>
            </tr>
          </tbody>
        </table>
        <br />
        <button>WORK🏋🏼‍♂️OUT</button>
        </center>
      </div>
    </>
  );
}

export default App;
