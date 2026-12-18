void setup() {
  // put your setup code here, to run once:
  Serial.begin(115200);
  delay(1000);
  Serial.println("ESP32 CONNECTION TEST");
}

void loop() {
  // put your main code here, to run repeatedly:
  Serial.println("ESP32 is working!");
  delay(1000);
}

