import { Document, Page, View, Text, StyleSheet, Image } from "@react-pdf/renderer";

// Logo asset
const logoUrl = "/logo.png";

const styles = StyleSheet.create({
  page: {
    padding: 30,
    fontSize: 13,
    fontFamily: "Helvetica",
    color: "#2c2e59",
    lineHeight: 1.4,
  },

  header: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    backgroundColor: "#1d2551",
    padding: 12,
    color: "white",
  },

  headerLeft: {
    fontSize: 22,
    fontWeight: "bold",
  },

  headerRight: {
    fontSize: 12,
  },

  logo: {
    width: 34,
    height: 34,
    marginLeft: 8,
  },

  title: {
    fontSize: 26,
    textAlign: "center",
    marginTop: 40,
    marginBottom: 22,
    fontWeight: "bold",
    letterSpacing: 1,
  },

  greeting: {
    fontSize: 13,
    fontWeight: "bold",
    marginBottom: 10,
    textTransform: "uppercase",
  },

  paragraph: {
    fontSize: 13,
    marginBottom: 12,
    lineHeight: 1.5,
  },

  listItem: {
    fontSize: 13,
    marginLeft: 22,
    marginBottom: 7,
  },

  signatureSection: {
    marginTop: 26,
    fontSize: 13,
    fontWeight: "bold",
    lineHeight: 1.3,
    alignItems: "flex-start",
  },

  signatureWrapper: {
    flexDirection: "row",
    justifyContent: "space-between",
    paddingLeft: 20,
    paddingRight: 20,
    marginBottom: 10,
  },

  circle: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: "#e77e51",
    position: "absolute",
    bottom: 30,
    right: 30,
  },

  squareTopLeft: {
    width: 70,
    height: 70,
    backgroundColor: "#f1b89d",
    position: "absolute",
    top: 0,
    left: 0,
  },

  circleTopLeft: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: "#e77e51",
    position: "absolute",
    top: 30,
    left: 30,
  },
});

export default function CustomOfferLetter({
  candidateName,
  course,
  joiningDate,
}) {
  const formattedName = candidateName?.trim()
    ? `MR. ${candidateName.toUpperCase()}`
    : "MR. DOE";

  const formattedDate = joiningDate
    ? new Date(joiningDate).toLocaleDateString("en-IN", {
        day: "2-digit",
        month: "long",
        year: "numeric",
      })
    : "27 January 2026";

  const selectedCourse =
    course || "Gen AI Full Stack Developer Internship";

  return (
    <Document>
      <Page size="A4" style={styles.page}>
        {/* Decorative shapes */}
        <View style={styles.squareTopLeft} />
        <View style={styles.circleTopLeft} />
        <View style={styles.circle} />

        {/* Header */}
        <View style={styles.header}>
          <View style={{ flexDirection: "row", alignItems: "center" }}>
            <Text style={styles.headerLeft}>CODING SAVVY</Text>
            <Image src={logoUrl} style={styles.logo} />
          </View>
          <Text style={styles.headerRight}>Date: {formattedDate}</Text>
        </View>

        {/* Title */}
        <Text style={styles.title}>OFFER OF INTERNSHIP</Text>

        {/* Greeting */}
        <Text style={styles.greeting}>Dear {formattedName},</Text>

        {/* Body */}
        <Text style={styles.paragraph}>
          We are pleased to offer you an internship with Coding Savvy in the
          <Text style={{ fontWeight: "bold" }}> {selectedCourse}</Text> program.
          This internship is designed to provide you with practical exposure,
          real-world project experience, and mentorship from industry experts.
        </Text>

        <Text style={styles.paragraph}>
          During this internship, your responsibilities will include:
        </Text>

        <View style={{ marginBottom: 12 }}>
          <Text style={styles.listItem}>• Working on real-world industry projects</Text>
          <Text style={styles.listItem}>• Developing practical technical skills</Text>
          <Text style={styles.listItem}>• Collaborating with mentors and peers</Text>
          <Text style={styles.listItem}>• Participating in reviews and assessments</Text>
        </View>

        <Text style={styles.paragraph}>
          You are expected to maintain professionalism and actively participate
          throughout the internship duration. Successful completion will make
          you eligible for certification from Coding Savvy.
        </Text>

        <Text style={styles.paragraph}>
          If you have any questions, feel free to contact our HR or Technical
          Support team. We look forward to having you onboard.
        </Text>

        {/* Signature */}
        <View style={styles.signatureWrapper} wrap={false}>
          <View style={styles.signatureSection}>
            <Text>Best Wishes,</Text>
            <Text>Kishan Tiwari</Text>
            <Text>CEO, Coding Savvy</Text>
          </View>

          <View style={styles.signatureSection}>
            <Text>Pune, Maharashtra, India</Text>
            <Text>codingsavvytechnologies@gmail.com</Text>
            <Text>www.codingsavvy.com</Text>
          </View>
        </View>
      </Page>
    </Document>
  );
}
