import './About.css'
import { BrowserRouter } from 'react-router-dom';

function About() {
    return (
        <>
            <div className="imga">
                <img src="SEO.png" width="100%" height={"510px"} />
                <div className="locke">
                    <h1>Welcome to our SEO services</h1>
                    <a href="">Home</a>
                </div>
            </div>
            <div className="SE">
                <div className="SEO">
                    <h1>Search engine optimization (SEO)</h1>
                    <p>On-page SEO, also known as on-site SEO, is the process of<br /> optimizing webpages and their content for search engines and<br /> users. This process helps pages rank higher on Google and<br /> drive more organic traffic. Common on-page SEO tasks include<br /> optimizing for search intent, refining title tags, adding internal<br /> links, and improving URLs. Below, we’ll cover various<br /> techniques to optimize your site for on-page factors.</p>
                </div>
                <div className="i">
                    <img src="sc.png" width="420px" height={"360px"} />
                </div>
            </div>
            <div className="why">
                <div className="wh">
                    <h1>Why Is On-Page SEO Important?</h1>
                    <p>On-page SEO is important because search engines rely on<br /> keywords and other on-page SEO elements to determine<br /> whether a page matches a user’s search intent. When a<br /> page is relevant and useful, Google displays it to the user.<br /> Google’s algorithm changes often, but user experience<br /> remains a priority. Google recommends focusing on<br /> “people-first content,” which means creating valuable<br /> content that aligns with user intent is more important than<br /> ever. n-Page SEO Techniques for Your Website Here are key<br /> on-page optimization techniques to consider:</p>
                    <h4>
                        ✔️ Working Real-world Live websites SEO
                        <br /><br />
                        ✔️ Place target keywords strategically
                        <br /><br />
                        ✔️ Write keyword-rich title tags
                        <br /><br />
                        ✔️ Write click-worthy meta descriptions
                        <br /><br />
                        ✔️ se headings and subheadings to structure your page
                        <br /><br />
                        ✔️ optimize URLs
                        <br /><br />
                        ✔️ Add internal links
                        <br /><br />
                        ✔️ Add external links
                        <br /><br />
                        ✔️ Include and optimize images
                    </h4>
                </div>
                <div className="imge">
                    <img src="up.png" width={"620px"} height={"730px"} />
                </div>
            </div>
        </>
    )
}

export default About;