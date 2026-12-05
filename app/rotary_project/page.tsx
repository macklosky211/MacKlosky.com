import { ProjectPage } from "@/app/components/project_page";
import { ARDUINO_CARD, C_CARD, B13_CARD, GIT_CARD } from "@/app/src/technologies";

export default function Main() {
  return (
    <ProjectPage
      title="Rotary Engine Compression Tester"
      summary="A hardware and software tool used to measure compression across individual chambers in a rotary engine for diagnostics and engine health analysis."
      technologies={[ARDUINO_CARD, C_CARD, B13_CARD, GIT_CARD]}
      links={{ github_link: "https://github.com/macklosky211/rotary-compression-tester" }}
      media={[{ kind: "image", src: "/images/RotaryCompressionTester_thumbnail.png", alt: "Rotary Engine Compression Tester" }]}
      details={details}
    />
  );
}

const details = `
A microcontroller-based rotary engine compression testing tool built with Arduino, designed to improve usability and test repeatability over common DIY solutions. The system performs real-time pressure sampling and presents consolidated results directly on an I2C display, eliminating the need for external recording devices or manual data capture.

Unlike many DIY compression testers that rely on video recording of a live display, this project records pressure readings and displays the results at the conclusion of each test. The device also supports repeated testing without requiring a power reset, enabling faster iteration and improved workflow during diagnostics.

This project was developed for relative measurement and comparison rather than absolute pressure accuracy; sensor calibration was intentionally omitted, as the primary goal was identifying compression ranges and trends.

## Features
* Push button test control with no power cycling required between runs
* Optimized sampling loop to capture pressure peaks during cranking
* On-device result storing, allowing for live data readings and post test summaries without the need for external devices.

## Physical Components
Note: These links were just the first ones that I found when putting together this list, you can easily find cheaper parts with some quick searching.

* [Arduino Nano](https://store-usa.arduino.cc/products/arduino-nano)
* [I2C Display](https://www.amazon.com/Display-SSD1315-Raspberry-WisBlock-Meshtastic/dp/B0DTPFRG8N?th=1) - Note: this can be customized, but I used a 128x64 display.
* [Pressure Transducer (0–200 PSI)](https://www.amazon.com/Pressure-Transducer-Sensor-Voltage-0-200PSI/dp/B0CNS3HKBM)
* [Push Button](https://www.elexp.com/products/6mm-square-tact-momentary-switch-7-mm-button-height-2-pin)
* [Spark Plug Adapter](https://www.summitracing.com/parts/pro-67407)
* [Brass Pipe Fitting](https://www.amazon.com/Brass-Bushing-Female-Pipe-Male/dp/B07RVC9BWY) - Note: You just need some adapter to attach the pressure transducer to the spark plug adapter, this and some JBWeld worked fine for me, but feel free to experiment.

I highly recommend a breadboard as well, otherwise you could 3D print some custom housing but I just used a breadboard for simplicity.

### You Will Need To Weld The Spark Plug Adapter to the Brass Pipe Fitting
You need a solid air-tight seal so that the pressure transducer can work accurately.

## Usage
### Flash The Arduino
**The .ino file presents many different customization options, but also dictates how the Arduino is set for input / output.**

The most important thing when messing with the .ino is to note which pins the button and sensor are meant to be attached, by default I specified the D3 pin for the push button and A0 for the pressure transducer. The I2C display should be attached to the A4 & A5 pins.

**It's important to set the screen size (in pixels) correctly, this can be set on lines 22–23.**

I recommend using the Arduino IDE to flash the Arduino after specifying all the variables to your liking. Note: You need to install the Adafruit_SSD1306 & Adafruit_GFX libraries for this project to work.

### Simply plug and play
After flashing the Arduino and wiring everything together you can simply replace your leading sparkplugs and press the button to begin testing.
`;
