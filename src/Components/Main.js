import React, { Component } from 'react'

import '../Css/Main.css';
 class Main extends Component {
  render() {
    return (
      <>
      <div className="body-image">
        <img src={require('../assets/images/body image.jpg')} alt="Body Image" className="body-img" width={14100} height={300}/>
      </div>
      <div className="services-section">

    <div className="container">
        <h1 className="page-title">Our Premium Watches</h1>

        <div className="card-grid">

            <div className="card">
                <div className="card-image">
                    <img src={require('../assets/images/image0.png')} alt="Design" />
                </div>
                <div class="card-content">
                    <h3>Movado</h3>
                    <p>₹74,625</p>
                    <a href="#" class="btn">Buy Now</a>
                </div>
            </div>

            <div class="card">
                <div class="card-image">
                    <img src={require('../assets/images/image1.png')} alt="Development" />
                </div>
                <div class="card-content">
                    <h3>Versace</h3>
                    <p>₹1,14,995</p>
                    <a href="#" class="btn">Buy Now</a>
                </div>
            </div>

            <div class="card">
                <div class="card-image">
                    <img src={require('../assets/images/image3.png')} alt="Marketing" />
                </div>
                <div class="card-content">
                    <h3>Armani Exchange</h3>
                    <p>₹32,500</p>
                    <a href="#" class="btn">Buy Now</a>
                </div>
            </div>
            <div class="card">
                <div class="card-image">
                    <img src={require('../assets/images/image4.png')} alt="Marketing" />
                </div>
                <div class="card-content">
                    <h3>Balmain</h3>
                    <p>₹55,000</p>
                    <a href="#" class="btn">Buy Now</a>
                </div>
            </div>
            <div class="card">
                <div class="card-image">
                    <img src={require('../assets/images/image5.png')} alt="Marketing" />
                </div>
                <div className="card-content">
                    <h3>Emporio Armani</h3>
                    <p>₹75,000</p>
                    <a href="#" class="btn">Buy Now</a>
                </div>
            </div>
            <div class="card">
                <div class="card-image">
                    <img src={require('../assets/images/image6.png')} alt="Marketing" />
                </div>
                <div class="card-content">
                    <h3>Tissot</h3>
                    <p>₹41,000</p>
                    <a href="#" class="btn">Buy Now</a>
                </div>
            </div>



        </div>
    </div>
    </div>




        
      </>
    )
  }
}
export default Main;
