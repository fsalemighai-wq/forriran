
import React from "react";
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  StatusBar,
} from "react-native";
import { Ionicons } from "@expo/vector-icons";
import { useRouter } from "expo-router";

const sections = [
  {
    title: "نهال امید",
    description: "ایده‌ها و فعالیت‌های پویش نهال امید",
    icon: "leaf-outline" as const,
    color: "#E8F2E9",
    route: "/nahal-omid",
  },
  {
    title: "محله من",
    description: "شناخت نیازها و ساختن محله‌ای بهتر",
    icon: "home-outline" as const,
    color: "#EAF0F5",
    route: "/mahale-man",
  },
  {
    title: "دست‌های همدل",
    description: "مشارکت در فعالیت‌های داوطلبانه و انسان‌دوستانه",
    icon: "heart-outline" as const,
    color: "#F5ECE8",
    route: "/dast-haye-hamdel",
  },
  {
    title: "پرچم افتخار ایران",
    description: "همبستگی، هویت ملی و افتخار به ایران",
    icon: "flag-outline" as const,
    color: "#F2EFE4",
    route: "/parem-iran",
  },
  {
    title: "ایران آماده",
    description: "آمادگی اجتماعی و تاب‌آوری در شرایط بحران",
    icon: "shield-checkmark-outline" as const,
    color: "#EAF0F5",
    route: "/iran-amadeh",
  },
  {
    title: "دانش‌آموزان پیشگام",
    description: "نقش دانش‌آموزان در پیشرفت جامعه",
    icon: "school-outline" as const,
    color: "#E8F2E9",
    route: "/danesh-amoozan-pishgam",
  },
  {
    title: "یاد رهبر شهید",
    description: "زندگینامه، خاطرات و یادبود",
    icon: "ribbon-outline" as const,
    color: "#F2EFE4",
    route: "/rahbar-shahid",
  },
  {
    title: "یادمان شجره طیبه میناب",
    description: "یادبود و گرامیداشت یاد عزیزان",
    icon: "flower-outline" as const,
    color: "#F5ECE8",
    route: "/shajareh-minab",
  },
];

export default function HomeScreen() {
  const router = useRouter();

  return (
    <View style={styles.container}>
      <StatusBar barStyle="dark-content" />

      <ScrollView showsVerticalScrollIndicator={false}>
        <View style={styles.header}>
          <View style={styles.headerTop}>
            <View style={styles.logo}>
              <Ionicons name="leaf" size={27} color="#FFFFFF" />
            </View>

            <View style={styles.headerText}>
              <Text style={styles.appTitle}>برای ایران</Text>
             
            </View>
          </View>

          <Text style={styles.welcome}>
          به جمع سازندگان فردای ایران خوش آمدی
          </Text>

          <Text style={styles.headerDescription}>
            با همدلی و مشارکت، آینده‌ای بهتر برای ایران می‌سازیم.
          </Text>
        </View>

        <View style={styles.banner}>
          <View style={styles.bannerIcon}>
            <Ionicons name="people-outline" size={31} color="#FFFFFF" />
          </View>

          <Text style={styles.bannerTitle}>ایران را با هم می‌سازیم</Text>

          <Text style={styles.bannerDescription}>
            هر فرد می‌تواند با یک قدم کوچک، تغییری بزرگ در جامعه ایجاد کند.
          </Text>
        </View>

        <View style={styles.sectionHeader}>
          <Text style={styles.sectionTitle}>بخش‌های پویش</Text>
          <Text style={styles.sectionCaption}>با بخش‌های مختلف آشنا شو</Text>
        </View>

        <View style={styles.grid}>
          {sections.map((item, index) => (
            <TouchableOpacity
              key={index}
              style={styles.card}
              activeOpacity={0.8}
              onPress={() => router.push(item.route as any)}
            >
              <View
                style={[
                  styles.cardIcon,
                  { backgroundColor: item.color },
                ]}
              >
                <Ionicons
                  name={item.icon}
                  size={27}
                  color="#286B49"
                />
              </View>

              <Text style={styles.cardTitle}>{item.title}</Text>

              <Text style={styles.cardDescription}>
                {item.description}
              </Text>

              <View style={styles.cardFooter}>
                <Text style={styles.cardLink}>مشاهده بخش</Text>
                <Ionicons
                  name="arrow-back"
                  size={15}
                  color="#286B49"
                />
              </View>
            </TouchableOpacity>
          ))}
        </View>

        <View style={styles.ideaBox}>
          <View style={styles.ideaIcon}>
            <Ionicons
              name="bulb-outline"
              size={25}
              color="#B17A35"
            />
          </View>

          <View style={styles.ideaText}>
            <Text style={styles.ideaTitle}>یک پیشنهاد برای امروز</Text>

            <Text style={styles.ideaDescription}>
              برای بهتر شدن محله‌ات، یک ایده کوچک پیدا کن و آن را با دیگران
              به اشتراک بگذار.
            </Text>
          </View>
        </View>

        <View style={styles.footer}>
          <Text style={styles.footerTitle}>به توان مردم</Text>
          <Text style={styles.footerText}>
            با هم، برای فردایی روشن‌تر
          </Text>
        </View>
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#F8F7F2",
  },

  header: {
    backgroundColor: "#174B39",
    paddingTop: 58,
    paddingHorizontal: 22,
    paddingBottom: 30,
    borderBottomLeftRadius: 27,
    borderBottomRightRadius: 27,
  },

  headerTop: {
    flexDirection: "row-reverse",
    alignItems: "center",
    gap: 12,
  },

  logo: {
    width: 53,
    height: 53,
    borderRadius: 17,
    backgroundColor: "#28654D",
    alignItems: "center",
    justifyContent: "center",
  },

  headerText: {
    alignItems: "flex-end",
  },

  appTitle: {
    color: "#FFFFFF",
    fontSize: 25,
    fontWeight: "bold",
  },

  appSubtitle: {
    color: "#C9DDD0",
    fontSize: 13,
    marginTop: 3,
  },

  welcome: {
    color: "#FFFFFF",
    fontSize: 17,
    fontWeight: "bold",
    textAlign: "right",
    marginTop: 26,
  },

  headerDescription: {
    color: "#D5E4DA",
    fontSize: 12,
    textAlign: "right",
    marginTop: 9,
    lineHeight: 21,
  },

  banner: {
    marginHorizontal: 20,
    marginTop: 20,
    padding: 20,
    backgroundColor: "#286B49",
    borderRadius: 21,
    alignItems: "flex-end",
  },

  bannerIcon: {
    width: 48,
    height: 48,
    borderRadius: 15,
    backgroundColor: "#438363",
    alignItems: "center",
    justifyContent: "center",
    marginBottom: 13,
  },

  bannerTitle: {
    color: "#FFFFFF",
    fontSize: 19,
    fontWeight: "bold",
  },

  bannerDescription: {
    color: "#E0ECE4",
    fontSize: 12,
    lineHeight: 21,
    textAlign: "right",
    marginTop: 8,
  },

  sectionHeader: {
    marginHorizontal: 21,
    marginTop: 27,
    marginBottom: 14,
    alignItems: "flex-end",
  },

  sectionTitle: {
    fontSize: 19,
    fontWeight: "bold",
    color: "#174B39",
  },

  sectionCaption: {
    fontSize: 11,
    color: "#879188",
    marginTop: 5,
  },

  grid: {
    flexDirection: "row-reverse",
    flexWrap: "wrap",
    justifyContent: "space-between",
    paddingHorizontal: 16,
  },

  card: {
    width: "48.3%",
    backgroundColor: "#FFFFFF",
    borderRadius: 18,
    padding: 14,
    marginBottom: 12,
    borderWidth: 1,
    borderColor: "#EAEDE8",
    minHeight: 174,
    alignItems: "flex-end",
  },

  cardIcon: {
    width: 47,
    height: 47,
    borderRadius: 14,
    alignItems: "center",
    justifyContent: "center",
    marginBottom: 12,
  },

  cardTitle: {
    color: "#254B39",
    fontSize: 14,
    fontWeight: "bold",
    textAlign: "right",
  },

  cardDescription: {
    color: "#829087",
    fontSize: 10,
    lineHeight: 17,
    textAlign: "right",
    marginTop: 6,
    flex: 1,
  },

  cardFooter: {
    flexDirection: "row-reverse",
    alignItems: "center",
    gap: 5,
    marginTop: 12,
  },

  cardLink: {
    fontSize: 10,
    color: "#286B49",
    fontWeight: "600",
  },

  ideaBox: {
    marginHorizontal: 20,
    marginTop: 13,
    padding: 16,
    backgroundColor: "#F1EBDD",
    borderRadius: 17,
    flexDirection: "row-reverse",
    alignItems: "flex-start",
    gap: 11,
  },

  ideaIcon: {
    width: 43,
    height: 43,
    borderRadius: 13,
    backgroundColor: "#F8F2E4",
    alignItems: "center",
    justifyContent: "center",
  },

  ideaText: {
    flex: 1,
    alignItems: "flex-end",
  },

  ideaTitle: {
    color: "#70552D",
    fontSize: 14,
    fontWeight: "bold",
  },

  ideaDescription: {
    color: "#85765E",
    fontSize: 11,
    lineHeight: 19,
    textAlign: "right",
    marginTop: 6,
  },

  footer: {
    alignItems: "center",
    paddingVertical: 27,
  },

  footerTitle: {
    color: "#174B39",
    fontSize: 15,
    fontWeight: "bold",
  },

  footerText: {
    color: "#879188",
    fontSize: 11,
    marginTop: 5,
  },
});
