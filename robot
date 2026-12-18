#include <Servo.h>

// HIRAYA differential-drive test/obstacle-avoidance sketch.
// Left motor pair -> L298N OUT1/OUT2; right pair -> OUT3/OUT4.
const uint8_t ENA = 5;
const uint8_t ENB = 6;
const uint8_t IN1 = 7;
const uint8_t IN2 = 8;
const uint8_t IN3 = 9;
const uint8_t IN4 = 10;

const uint8_t IR_LEFT_PIN = A0;
const uint8_t IR_RIGHT_PIN = A1;
const uint8_t TRIG_PIN = 11;
const uint8_t ECHO_PIN = 12;
const uint8_t PAN_PIN = 3;
const uint8_t TILT_PIN = 4;

const uint8_t DRIVE_SPEED = 160;
const uint16_t OBSTACLE_CM = 25;

Servo panServo;
Servo tiltServo;

void stopMotors() {
  analogWrite(ENA, 0);
  analogWrite(ENB, 0);
  digitalWrite(IN1, LOW);
  digitalWrite(IN2, LOW);
  digitalWrite(IN3, LOW);
  digitalWrite(IN4, LOW);
}

void driveForward(uint8_t speedValue) {
  digitalWrite(IN1, HIGH);
  digitalWrite(IN2, LOW);
  digitalWrite(IN3, HIGH);
  digitalWrite(IN4, LOW);
  analogWrite(ENA, speedValue);
  analogWrite(ENB, speedValue);
}

void driveBackward(uint8_t speedValue) {
  digitalWrite(IN1, LOW);
  digitalWrite(IN2, HIGH);
  digitalWrite(IN3, LOW);
  digitalWrite(IN4, HIGH);
  analogWrite(ENA, speedValue);
  analogWrite(ENB, speedValue);
}

void pivotLeft(uint8_t speedValue) {
  digitalWrite(IN1, LOW);
  digitalWrite(IN2, HIGH);
  digitalWrite(IN3, HIGH);
  digitalWrite(IN4, LOW);
  analogWrite(ENA, speedValue);
  analogWrite(ENB, speedValue);
}

uint16_t readDistanceCm() {
  digitalWrite(TRIG_PIN, LOW);
  delayMicroseconds(3);
  digitalWrite(TRIG_PIN, HIGH);
  delayMicroseconds(10);
  digitalWrite(TRIG_PIN, LOW);

  // 25 ms timeout is about 4 m round-trip range; zero means no echo.
  unsigned long duration = pulseIn(ECHO_PIN, HIGH, 25000UL);
  if (duration == 0) return 0;
  return (uint16_t)(duration / 58UL);
}

void setup() {
  pinMode(ENA, OUTPUT);
  pinMode(ENB, OUTPUT);
  pinMode(IN1, OUTPUT);
  pinMode(IN2, OUTPUT);
  pinMode(IN3, OUTPUT);
  pinMode(IN4, OUTPUT);
  pinMode(IR_LEFT_PIN, INPUT_PULLUP);
  pinMode(IR_RIGHT_PIN, INPUT_PULLUP);
  pinMode(TRIG_PIN, OUTPUT);
  pinMode(ECHO_PIN, INPUT);

  panServo.attach(PAN_PIN);
  tiltServo.attach(TILT_PIN);
  panServo.write(90);
  tiltServo.write(90);
  stopMotors();
  delay(500);
}

void loop() {
  // The selected IR break-beam receivers pull LOW when their beam is blocked.
  bool leftBeamBlocked = (digitalRead(IR_LEFT_PIN) == LOW);
  bool rightBeamBlocked = (digitalRead(IR_RIGHT_PIN) == LOW);
  uint16_t distance = readDistanceCm();
  bool closeObstacle = (distance != 0 && distance < OBSTACLE_CM);

  if (leftBeamBlocked || rightBeamBlocked || closeObstacle) {
    stopMotors();
    delay(150);
    driveBackward(DRIVE_SPEED);
    delay(300);
    pivotLeft(DRIVE_SPEED);
    delay(450);
    stopMotors();
    delay(100);
  } else {
    driveForward(DRIVE_SPEED);
  }

  delay(30);
}
