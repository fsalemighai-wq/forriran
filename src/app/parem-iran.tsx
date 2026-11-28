
import React from "react";
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  Image,
  Pressable,
  SafeAreaView,
} from "react-native";
import { Ionicons } from "@expo/vector-icons";
import { useRouter } from "expo-router";

export default function ParchamIranScreen() {
  const router = useRouter();

  return (
    <SafeAreaView style={styles.safeArea}>
      <ScrollView
        style={styles.container}
        contentContainerStyle={styles.content}
        showsVerticalScrollIndicator={false}
      >
        {/* سربرگ */}
        <View style={styles.header}>
          <Pressable
            style={styles.backButton}
            onPress={() => router.back()}
          >
            <Ionicons
              name="arrow-forward"
              size={25}
              color="#FFFFFF"
            />
          </Pressable>

          <View style={styles.headerText}>
            <Text style={styles.headerTitle}>
              پرچم افتخار ایران
            </Text>
            <Text style={styles.headerSubtitle}>
              نماد هویت و همبستگی ملی
            </Text>
          </View>

          <View style={styles.headerIcon}>
            <Ionicons
              name="flag"
              size={27}
              color="#FFFFFF"
            />
          </View>
        </View>

        {/* معرفی */}
        <View style={styles.hero}>
          <View style={styles.heroIcon}>
            <Ionicons
              name="flag-outline"
              size={35}
              color="#28734D"
            />
          </View>

          <Text style={styles.heroTitle}>
            یک پرچم، یک ملت
          </Text>

          <Text style={styles.heroDescription}>
            پرچم ایران، نشانی از هویت ملی، تاریخ و همبستگی
            مردم این سرزمین است.
          </Text>
        </View>

        <View style={styles.mainContent}>
          {/* تصویر پرچم */}
          <View style={styles.flagCard}>
            <Image
              source={require("../../assets/images/iran-flag.png")}
              style={styles.flagImage}
              resizeMode="contain"
            />

            <Text style={styles.flagCaption}>
              پرچم رسمی جمهوری اسلامی ایران
            </Text>
          </View>

          {/* درباره پرچم */}
          <View style={styles.infoCard}>
            <View style={styles.infoHeading}>
              <Ionicons
                name="alert-circle-outline"
                size={23}
                color="#398357"
              />
              <Text style={styles.infoTitle}>
                درباره پرچم ایران
              </Text>
            </View>

            <Text style={styles.infoDescription}>
              پرچم سه‌رنگ ایران، نمادی از تاریخ، هویت و پیوند
              مردم با سرزمینشان است. این پرچم در رویدادهای
              ملی و اجتماعی، یادآور تعلق مشترک ایرانیان
              به میهن است.
            </Text>
          </View>

          {/* سه رنگ پرچم */}
          <View style={styles.valuesCard}>
            <Text style={styles.valuesTitle}>
              سه رنگ، سه مفهوم
            </Text>

            <View style={styles.valueRow}>
              <View
                style={[
                  styles.colorMark,
                  { backgroundColor: "#239653" },
                ]}
              />
              <View style={styles.valueText}>
                <Text style={styles.valueTitle}>سبز</Text>
                <Text style={styles.valueDescription}>
                  نماد سرسبزی و آبادانی
                </Text>
              </View>
            </View>

            <View style={styles.valueRow}>
              <View
                style={[
                  styles.colorMark,
                  {
                    backgroundColor: "#FFFFFF",
                    borderWidth: 1,
                    borderColor: "#DDD",
                  },
                ]}
              />
              <View style={styles.valueText}>
                <Text style={styles.valueTitle}>سفید</Text>
                <Text style={styles.valueDescription}>
                  نماد صلح و پاکی
                </Text>
              </View>
            </View>

            <View style={styles.valueRow}>
              <View
                style={[
                  styles.colorMark,
                  { backgroundColor: "#D62828" },
                ]}
              />
              <View style={styles.valueText}>
                <Text style={styles.valueTitle}>قرمز</Text>
                <Text style={styles.valueDescription}>
                  نماد شجاعت و ایستادگی
                </Text>
              </View>
            </View>
          </View>

          {/* ملت مبعوث */}
          <View style={styles.peopleCard}>
            <View style={styles.peopleHeader}>
              <Ionicons
                name="people"
                size={25}
                color="#398357"
              />
              <Text style={styles.peopleTitle}>
                ملت مبعوث
              </Text>
            </View>

            <View style={styles.peopleHighlight}>
              <Text style={styles.peopleNumber}>
                بیش از ۲۷۰ شب
              </Text>
              <Text style={styles.peopleNumberCaption}>
                حضور و همراهی مردم در اجتماعات شبانه
              </Text>
            </View>

            <Text style={styles.peopleDescription}>
              در ماه‌های گذشته، مردم در شهرهای مختلف ایران،
              شب‌های متعددی در میادین اصلی و خیابان‌ها گرد
              هم آمده‌اند. در این اجتماعات، بسیاری از حاضران
              با در دست داشتن پرچم سه‌رنگ ایران، همبستگی
              خود را با کشور و حمایتشان از دفاع از میهن
              ابراز کرده‌اند.
            </Text>

            

            <View style={styles.peopleQuote}>
              <Ionicons
                name="flag-outline"
                size={21}
                color="#398357"
              />
              <Text style={styles.peopleQuoteText}>
                ایران، سرزمین مشترک ما و پرچم آن نماد
                هویت ملی ماست.
              </Text>
            </View>

            
          </View>
        </View>

        {/* پایین صفحه */}
        <View style={styles.footer}>
          <Ionicons
            name="heart"
            size={20}
            color="#D65A55"
          />
          <Text style={styles.footerText}>
            ایران را با هم می‌سازیم
          </Text>
          <Text style={styles.footerCaption}>
            به توان مردم | پرچم افتخار ایران
          </Text>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: "#F8F7F2",
  },
  container: {
    flex: 1,
    backgroundColor: "#F8F7F2",
  },
  content: {
    paddingBottom: 20,
  },

  // سربرگ
  header: {
    backgroundColor: "#124B3A",
    paddingTop: 55,
    paddingBottom: 24,
    paddingHorizontal: 20,
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
  },
  backButton: {
    width: 40,
    height: 40,
    alignItems: "center",
    justifyContent: "center",
  },
  headerText: {
    flex: 1,
    alignItems: "flex-end",
    marginRight: 12,
  },
  headerTitle: {
    color: "#FFFFFF",
    fontSize: 23,
    fontWeight: "bold",
  },
  headerSubtitle: {
    color: "#D4E6D9",
    fontSize: 12,
    marginTop: 5,
  },
  headerIcon: {
    width: 48,
    height: 48,
    borderRadius: 16,
    backgroundColor: "#28694F",
    alignItems: "center",
    justifyContent: "center",
  },

  // معرفی
  hero: {
    backgroundColor: "#E8F2E8",
    margin: 17,
    borderRadius: 22,
    padding: 22,
    alignItems: "center",
  },
  heroIcon: {
    width: 65,
    height: 65,
    backgroundColor: "#FFFFFF",
    borderRadius: 22,
    alignItems: "center",
    justifyContent: "center",
    marginBottom: 13,
  },
  heroTitle: {
    fontSize: 20,
    fontWeight: "bold",
    color: "#24583B",
  },
  heroDescription: {
    fontSize: 13,
    color: "#617467",
    textAlign: "center",
    lineHeight: 24,
    marginTop: 10,
  },

  mainContent: {
    paddingHorizontal: 17,
  },

  // کارت پرچم
  flagCard: {
    backgroundColor: "#FFFFFF",
    borderRadius: 18,
    padding: 16,
    marginBottom: 12,
    elevation: 1,
  },
  flagImage: {
    width: "100%",
    aspectRatio: 1.5,
    alignSelf: "center",
  },
  flagCaption: {
    textAlign: "center",
    color: "#718076",
    fontSize: 13,
    marginTop: 12,
  },

  // درباره پرچم
  infoCard: {
    backgroundColor: "#FFFFFF",
    borderRadius: 18,
    padding: 16,
    marginBottom: 12,
  },
  infoHeading: {
    flexDirection: "row-reverse",
    alignItems: "center",
    gap: 8,
    marginBottom: 10,
  },
  infoTitle: {
    fontSize: 16,
    fontWeight: "bold",
    color: "#294435",
  },
  infoDescription: {
    fontSize: 12,
    lineHeight: 24,
    color: "#78847C",
    textAlign: "right",
  },

  // رنگ‌های پرچم
  valuesCard: {
    backgroundColor: "#FFFFFF",
    borderRadius: 18,
    padding: 16,
    marginBottom: 12,
  },
  valuesTitle: {
    fontSize: 18,
    fontWeight: "bold",
    color: "#263F32",
    textAlign: "right",
    marginBottom: 18,
  },
  valueRow: {
    flexDirection: "row",
    alignItems: "center",
    marginBottom: 17,
  },
  colorMark: {
    width: 35,
    height: 35,
    borderRadius: 10,
    marginRight: 12,
  },
  valueText: {
    flex: 1,
    alignItems: "flex-end",
  },
  valueTitle: {
    fontSize: 15,
    fontWeight: "bold",
    color: "#294435",
  },
  valueDescription: {
    fontSize: 12,
    color: "#78847C",
    marginTop: 3,
  },

  // ملت مبعوث
  peopleCard: {
    backgroundColor: "#FFFFFF",
    borderRadius: 18,
    padding: 16,
    marginBottom: 12,
    borderWidth: 1,
    borderColor: "#E8ECE6",
  },
  peopleHeader: {
    flexDirection: "row-reverse",
    alignItems: "center",
    gap: 9,
    marginBottom: 16,
  },
  peopleTitle: {
    fontSize: 19,
    fontWeight: "bold",
    color: "#294435",
  },
  peopleHighlight: {
    backgroundColor: "#E8F2E8",
    borderRadius: 16,
    padding: 17,
    alignItems: "center",
    marginBottom: 15,
  },
  peopleNumber: {
    fontSize: 25,
    fontWeight: "bold",
    color: "#28734D",
  },
  peopleNumberCaption: {
    fontSize: 11,
    color: "#617467",
    marginTop: 6,
  },
  peopleDescription: {
    fontSize: 13,
    color: "#78847C",
    textAlign: "right",
    lineHeight: 25,
    marginBottom: 12,
  },
  peopleQuote: {
    flexDirection: "row-reverse",
    alignItems: "center",
    gap: 9,
    backgroundColor: "#E8F2E8",
    borderRadius: 13,
    padding: 13,
    marginTop: 3,
  },
  peopleQuoteText: {
    flex: 1,
    fontSize: 12,
    color: "#294435",
    textAlign: "right",
    lineHeight: 22,
    fontWeight: "600",
  },
  sourceText: {
    fontSize: 10,
    color: "#91A095",
    textAlign: "right",
    lineHeight: 20,
    marginTop: 13,
  },

  // پایین صفحه
  footer: {
    alignItems: "center",
    paddingVertical: 25,
  },
  footerText: {
    color: "#476653",
    fontSize: 13,
    fontWeight: "bold",
    marginTop: 8,
  },
  footerCaption: {
    color: "#91A095",
    fontSize: 11,
    marginTop: 5,
  },
});
