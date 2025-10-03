import { Link } from 'react-router-dom'
export default function Home(){ 
  return (
    <div className="container">
      <header style={{display:'flex',justifyContent:'space-between',alignItems:'center'}}>
        <h1>Event Booking App</h1>
        <nav>
          <Link to="/bookings" className="btn">Bookings</Link>
        </nav>
      </header>

      <main style={{marginTop:20}}>
        <div className="card">
          <h2>Welcome!</h2>
          <p>Book Your Event Here</p>
          <div style={{marginTop:12}}><Link to="/bookings" className="btn">Go to Bookings</Link></div>
        </div>
      </main>
    </div>
  )
}
