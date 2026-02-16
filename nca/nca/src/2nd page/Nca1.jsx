import './Nca.css';

function Nca1() {
  return (
    <>
      <div className="im">
        <div className="imm">
          <img src="softa.png" width="100%" height={"750px"} />
          <div className="lock">
            <h1 className="head">Software development <br />services </h1>
            <p className="head1">We deliver tailored software solutions, including web applications,<br /> mobile apps, enterprise platforms, and cloud-based services. </p>
            <div>
              <button className="bttn1">Get your software solution</button>
            </div>
          </div>
        </div>

        <div className="immm">
          <img src="security.png" width="100%" height={"750px"} />
          <div className="lock">
            <h1>Mobile App development</h1>
            <p>Build high-performance mobile applications for Android and iOS. We<br /> design user-friendly, scalable, and secure apps tailored to your business<br /><spam>needs.</spam> </p>
            <div>
              <button className="bttn">Get your mobile app</button>
            </div>
          </div>
        </div>
        
        <div className="imn">
          <img src="and.png" width="100%" height={"750px"} />
          <div className="lock">
            <h1 className="head">Data Science and Analytics</h1>
            <p className="head1">Learn data analysis, ML, and visualization. Master Python, statistics,<br /> Pandas, NumPy, and Scikit-learn.</p>
            <div>
              <button className="bttn2">Learn more</button>
              <button className="bttn3">Our course</button>
            </div>
          </div>
        </div>
      </div>
    </>
  )
}

export default Nca1;