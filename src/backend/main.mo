import Array "mo:core/Array";
import List "mo:core/List";
import Int "mo:core/Int";
import Iter "mo:core/Iter";
import Text "mo:core/Text";
import Order "mo:core/Order";
import Map "mo:core/Map";
import Time "mo:core/Time";
import Runtime "mo:core/Runtime";
import Principal "mo:core/Principal";
import MixinAuthorization "authorization/MixinAuthorization";
import AccessControl "authorization/access-control";

actor {
  let accessControlState = AccessControl.initState();
  include MixinAuthorization(accessControlState);

  type Allergy = {
    name : Text;
    severity : Text;
  };

  type EmergencyContact = {
    name : Text;
    phone : Text;
  };

  public type Patient = {
    name : Text;
    mobile : Text;
    email : Text;
    profession : Text;
    medicalInsurance : Bool;
    bloodGroup : Text;
    medicalCondition : Text;
    allergies : [Allergy];
    address : Text;
    emergencyContact : EmergencyContact;
    neighbours : [EmergencyContact];
    healthCardId : Text;
    registrationTime : Time.Time;
  };

  module Patient {
    public func compare(p1 : Patient, p2 : Patient) : Order.Order {
      switch (Text.compare(p1.name, p2.name)) {
        case (#equal) { Int.compare(p1.registrationTime, p2.registrationTime) };
        case (order) { order };
      };
    };
  };

  public type Reminder = {
    id : Text;
    text : Text;
    time : Time.Time;
    createdBy : Principal;
    createdAt : Time.Time;
  };

  module Reminder {
    public func compare(r1 : Reminder, r2 : Reminder) : Order.Order {
      switch (Int.compare(r1.time, r2.time)) {
        case (#equal) { Text.compare(r1.text, r2.text) };
        case (order) { order };
      };
    };
  };

  public type Hospital = {
    name : Text;
    distanceKm : Float;
    phoneNumber : Text;
    availability : Bool;
  };

  public type HealthTip = {
    id : Text;
    tip : Text;
    createdAt : Time.Time;
  };

  public type UserProfile = {
    name : Text;
  };

  let patientMap = Map.empty<Principal, Patient>();
  let reminderMap = Map.empty<Text, Reminder>();
  let hospitalMap = Map.empty<Text, Hospital>();
  let healthTipsList = List.empty<HealthTip>();
  let sentEmergencyList = List.empty<{ id : Text; recipient : Text }>();
  let userProfiles = Map.empty<Principal, UserProfile>();

  func generateHealthCardId(principal : Principal) : Text {
    principal.toText();
  };

  public query ({ caller }) func getCallerUserProfile() : async ?UserProfile {
    if (not (AccessControl.hasPermission(accessControlState, caller, #user))) {
      Runtime.trap("Unauthorized: Only users can view profiles");
    };
    userProfiles.get(caller);
  };

  public query ({ caller }) func getUserProfile(user : Principal) : async ?UserProfile {
    if (caller != user and not AccessControl.isAdmin(accessControlState, caller)) {
      Runtime.trap("Unauthorized: Can only view your own profile");
    };
    userProfiles.get(user);
  };

  public shared ({ caller }) func saveCallerUserProfile(profile : UserProfile) : async () {
    if (not (AccessControl.hasPermission(accessControlState, caller, #user))) {
      Runtime.trap("Unauthorized: Only users can save profiles");
    };
    userProfiles.add(caller, profile);
  };

  public shared ({ caller }) func registerPatient(
    name : Text,
    mobile : Text,
    email : Text,
    profession : Text,
    medicalInsurance : Bool,
    bloodGroup : Text,
    medicalCondition : Text,
    allergies : ?[Allergy],
    address : Text,
    emergencyContact : EmergencyContact,
    neighbours : [EmergencyContact]
  ) : async Text {
    if (not AccessControl.hasPermission(accessControlState, caller, #user)) {
      Runtime.trap("Unauthorized: Only users can register");
    };

    if (mobile.size() != 10) { Runtime.trap("Invalid mobile number. Must be exactly 10 digits") };
    if (not email.endsWith(#text "@gmail.com")) { Runtime.trap("Invalid email. Must be @gmail.com") };
    if (neighbours.size() != 2) { Runtime.trap("Incorrect number of neighbour contacts") };

    let healthCardId = generateHealthCardId(caller);

    let patient : Patient = {
      name;
      mobile;
      email;
      profession;
      medicalInsurance;
      bloodGroup;
      medicalCondition;
      allergies = switch (allergies) { case (null) { [] }; case (?a) { a } };
      address;
      emergencyContact;
      neighbours;
      healthCardId;
      registrationTime = Time.now();
    };

    patientMap.add(caller, patient);
    healthCardId;
  };

  public query ({ caller }) func getPatient(lookupPrincipal : Principal) : async ?Patient {
    if (not AccessControl.hasPermission(accessControlState, caller, #user)) {
      Runtime.trap("Unauthorized: Not allowed to view patient data");
    };
    if (caller != lookupPrincipal and not AccessControl.isAdmin(accessControlState, caller)) {
      Runtime.trap("Unauthorized: Can only view your own patient data");
    };
    patientMap.get(lookupPrincipal);
  };

  public query ({ caller }) func getHospitals() : async [Hospital] {
    hospitalMap.values().toArray();
  };

  public query ({ caller }) func getHealthTips() : async [HealthTip] {
    healthTipsList.toArray();
  };

  public shared ({ caller }) func addHospital(
    name : Text,
    distanceKm : Float,
    phoneNumber : Text,
    availability : Bool,
  ) : async () {
    if (not (AccessControl.hasPermission(accessControlState, caller, #admin))) {
      Runtime.trap("Unauthorized: Only admins can add hospitals");
    };
    hospitalMap.add(name, { name; distanceKm; phoneNumber; availability });
  };

  public shared ({ caller }) func addHealthTip(tip : Text) : async () {
    if (not (AccessControl.hasPermission(accessControlState, caller, #admin))) {
      Runtime.trap("Unauthorized: Only admins can add health tips");
    };
    let id = Time.now().toText();
    healthTipsList.add({
      id;
      tip;
      createdAt = Time.now();
    });
  };

  public shared ({ caller }) func setReminder(
    id : Text,
    text : Text,
    time : Time.Time,
  ) : async () {
    if (not AccessControl.hasPermission(accessControlState, caller, #user)) {
      Runtime.trap("Unauthorized: Only users can set reminders");
    };

    let reminder : Reminder = {
      id;
      text;
      time;
      createdBy = caller;
      createdAt = Time.now();
    };

    reminderMap.add(id, reminder);
  };

  public shared ({ caller }) func sendEmergencyAlerts(location : Text) : async () {
    if (not AccessControl.hasPermission(accessControlState, caller, #user)) {
      Runtime.trap("Unauthorized: Only users can send emergency alerts");
    };

    let patient = switch (patientMap.get(caller)) {
      case (null) { Runtime.trap("Patient not found") };
      case (?p) { p };
    };

    for (neighbour in patient.neighbours.values()) {
      let alertId = Time.now().toText() # neighbour.phone;
      sentEmergencyList.add({ id = alertId; recipient = neighbour.phone });
    };

    let hospitalAlertId = Time.now().toText() # patient.emergencyContact.phone;
    sentEmergencyList.add({ id = hospitalAlertId; recipient = patient.emergencyContact.phone });
  };

  public query ({ caller }) func getReminders() : async [Reminder] {
    if (not AccessControl.hasPermission(accessControlState, caller, #user)) {
      Runtime.trap("Unauthorized: Only users can view reminders");
    };

    let allReminders = reminderMap.values().toArray();
    let userReminders = allReminders.filter(func(r) { r.createdBy == caller });
    userReminders.sort();
  };

  public query ({ caller }) func getHealthCard(callerId : Principal) : async ?Patient {
    if (not AccessControl.hasPermission(accessControlState, caller, #user)) {
      Runtime.trap("Unauthorized: Only users can view health cards");
    };
    if (caller != callerId and not AccessControl.isAdmin(accessControlState, caller)) {
      Runtime.trap("Unauthorized: Can only view your own health card");
    };
    patientMap.get(callerId);
  };

  public query ({ caller }) func getCardById(patId : Principal) : async ?Patient {
    if (not AccessControl.hasPermission(accessControlState, caller, #user)) {
      Runtime.trap("Unauthorized: Only users can view health cards");
    };
    if (caller != patId and not AccessControl.isAdmin(accessControlState, caller)) {
      Runtime.trap("Unauthorized: Can only view your own health card");
    };
    patientMap.get(patId);
  };

  public query ({ caller }) func getAllPatients() : async [Patient] {
    if (not (AccessControl.hasPermission(accessControlState, caller, #admin))) {
      Runtime.trap("Unauthorized: Only admins can view all patients");
    };
    patientMap.values().toArray().sort();
  };

  public query ({ caller }) func getAllReminders() : async [Reminder] {
    if (not (AccessControl.hasPermission(accessControlState, caller, #admin))) {
      Runtime.trap("Unauthorized: Only admins can view all reminders");
    };
    reminderMap.values().toArray().sort();
  };

  public query ({ caller }) func getAllEmergencyAlertLogs() : async [(Text, Text)] {
    if (not (AccessControl.hasPermission(accessControlState, caller, #admin))) {
      Runtime.trap("Unauthorized: Only admins can view emergency alerts");
    };
    let resultArray = sentEmergencyList.toArray();
    resultArray.map(func(record) { (record.id, record.recipient) });
  };
};
