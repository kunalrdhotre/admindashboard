import {
  Document,
  Page,
  Text,
  View,
  StyleSheet,
  Image,
} from "@react-pdf/renderer";

const styles = StyleSheet.create({
  page: {
    backgroundColor: "#fffefc",
    padding: 0,
    flexDirection: "row",
    fontFamily: "Helvetica", // default PDF font
  },
  leftStrip: {
    width: "25%",
    backgroundColor: "#1e3a8a",
    color: "white",
    padding: 25,
    justifyContent: "space-between",
    alignItems: "flex-start",
  },
  rightContent: {
    width: "75%",
    padding: 50,
    position: "relative",
  },
  border: {
    position: "absolute",
    top: 15,
    bottom: 15,
    left: 15,
    right: 15,
    borderWidth: 2,
    borderColor: "#d4af37",
  },
  logo: {
    width: 80,
    height: 80,
    marginBottom: 20,
  },
  instituteName: {
    fontSize: 32,
    fontWeight: "bold",
    color: "#1e3a8a",
    textAlign: "center",
    marginBottom: 10,
  },
  certificateTitle: {
    fontSize: 38,
    textAlign: "center",
    color: "#bfa12f",
    marginVertical: 20,
  },
  description: {
    fontSize: 16,
    textAlign: "center",
    marginVertical: 5,
  },
  participantName: {
    fontSize: 28,
    fontWeight: "bold",
    textAlign: "center",
    marginVertical: 12,
    color: "#1f2937",
  },
  courseName: {
    fontSize: 20,
    fontWeight: "bold",
    textAlign: "center",
    marginVertical: 10,
  },
  duration: {
    fontSize: 14,
    textAlign: "center",
    marginVertical: 5,
  },
  certificateNumber: {
    fontSize: 12,
    textAlign: "right",
    color: "#6b7280",
  },
  signatures: {
    flexDirection: "row",
    justifyContent: "space-between",
    marginTop: 60,
    paddingHorizontal: 20,
  },
  signBlock: {
    alignItems: "center",
  },
  signImg: {
    height: 50,
    marginBottom: 5,
  },
  signName: {
    fontSize: 12,
    fontWeight: "bold",
  },
  signTitle: {
    fontSize: 10,
    color: "#374151",
  },
  leftStripHeading: {
    fontSize: 18,
    fontWeight: "bold",
    marginBottom: 15,
  },
  leftStripText: {
    fontSize: 12,
    marginBottom: 8,
  },
  watermark: {
    position: "absolute",
    fontSize: 100,
    color: "#f3f3f3",
    opacity: 0.1,
    textAlign: "center",
    top: 150,
    left: 0,
    right: 0,
  },
});

export default function CertificateGenerator({ data }) {
  return (
    <Document>
      <Page size="A4" orientation="landscape" style={styles.page}>
        {/* Decorative border */}
        <View style={styles.border} />

        {/* Watermark */}
        <Text style={styles.watermark}>Coding Savvy</Text>

        {/* Left Strip */}
        <View style={styles.leftStrip}>
          <Image
            src="https://i.ibb.co/kxR5wW0/logo.png"
            style={styles.logo}
          />
          <Text style={styles.leftStripHeading}>Coding Savvy</Text>
          <Text style={styles.leftStripText}>Empowering Developers</Text>
          <Text style={styles.leftStripText}>ISO 9001:2015</Text>
          <Text style={styles.leftStripText}>support@codingsavvy.com</Text>
          <Text style={styles.leftStripText}>www.codingsavvy.com</Text>
        </View>

        {/* Right Content */}
        <View style={styles.rightContent}>
          <Text style={styles.certificateNumber}>
            Certificate No: {data.certNo}
          </Text>

          <Text style={styles.instituteName}>Coding Savvy</Text>

          <Text style={styles.certificateTitle}>Certificate of Completion</Text>

          <Text style={styles.description}>This is to certify that</Text>

          <Text style={styles.participantName}>{data.name}</Text>

          <Text style={styles.description}>has successfully completed the course</Text>

          <Text style={styles.courseName}>Advanced Full Stack Web Development</Text>

          <Text style={styles.description}>organized by Coding Savvy</Text>

          <Text style={styles.duration}>
            Duration: {data.fromDate} to {data.toDate}
          </Text>

          {/* Signatures */}
          <View style={styles.signatures}>
            <View style={styles.signBlock}>
              {data.sign1 && <Image src={data.sign1} style={styles.signImg} />}
              <Text style={styles.signName}>Aman Kumar</Text>
              <Text style={styles.signTitle}>CEO & Founder</Text>
            </View>

            <View style={styles.signBlock}>
              {data.sign2 && <Image src={data.sign2} style={styles.signImg} />}
              <Text style={styles.signName}>Pawan Kr. Rishu</Text>
              <Text style={styles.signTitle}>COO & Founder</Text>
            </View>
          </View>
        </View>
      </Page>
    </Document>
  );
}

