
import React from "react";
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  StatusBar,
  Image,
} from "react-native";
import { Ionicons } from "@expo/vector-icons";
import { useRouter } from "expo-router";

const timeline = [
  {
    date: "۹ اسفند ۱۴۰۴",
    title: "صبحی که به یادها سپرده شد",
    text: "صبح نهم اسفند، دانش‌آموزان و معلمان در مدرسه شجره طیبه میناب حضور داشتند. در میانه روز، مدرسه هدف حمله موشکی آمریکا قرار گرفت؛ حمله‌ای که به شهادت شمار زیادی از دانش‌آموزان، معلمان و کارکنان مدرسه انجامید و خانواده‌های بسیاری را داغدار کرد.",
  },
  {
    date: "پس از حمله",
    title: "روزهای جست‌وجو و انتظار",
    text: "خانواده‌ها برای یافتن فرزندانشان روزهای بسیار دشواری را پشت سر گذاشتند. مادران و پدران در میان نگرانی و بی‌خبری، چشم‌انتظار خبری از فرزندان خود بودند.",
  },
  {
    date: "ماه‌های پس از حادثه",
    title: "روایت خانواده‌ها و معلمان",
    text: "با گذشت زمان، مادران، پدران و معلمان بازمانده از خاطرات دانش‌آموزان شهید و لحظات روز حادثه گفتند؛ روایت‌هایی که نام و یاد شهدای شجره طیبه را زنده نگه می‌دارد.",
  },
  {
    date: "مهر ۱۴۰۵",
    title: "مدرسه در کنار یادمان شهدا",
    text: "مدرسه جدید شجره طیبه برای ادامه تحصیل دانش‌آموزان افتتاح شد و محل مدرسه پیشین به یادمان شهدای این حادثه تبدیل شد.",
  },
];

const stories = [
  {
    icon: "heart-outline" as const,
    category: "روایت یک مادر",
    title: "نرگس زارعی؛ مادر محمدعلی و علی‌اکبر",
    text: "نرگس زارعی، مادر دو شهید دانش‌آموز، از آخرین شب کنار فرزندانش خاطره‌ای فراموش‌نشدنی نقل کرده است. علی‌اکبر که مدتی به دلیل بیماری به مدرسه نرفته بود، در آن روزها همراه خانواده روزه کله‌گنجشکی می‌گرفت. شب پیش از حادثه از مادرش خواسته بود برای سحر بیدارش کنند؛ اما صبح دیر از خواب بیدار شد و فرصت سحری از دست رفت. با این حال آماده شد و همراه برادرش محمدعلی راهی مدرسه شد.",
    extra: "مادرشان گفته است که حدود ۴۵ روز بعد، وقتی وسایل فرزندانش را تحویل گرفتند، خوراکی‌ای که پدر برای علی‌اکبر آماده کرده بود، دست‌نخورده در کیفش باقی مانده بود. او همچنین از آخرین شب گفته است؛ شبی که محمدعلی به سراغ برادر کوچک‌تر، خواهر و مادرش رفت و سر همه را بوسید. بعدها مادر با خود فکر کرد شاید آن شب در حال خداحافظی بوده است.",
  },
  {
    icon: "flower-outline" as const,
    category: "روایت یک مادر",
    title: "رضا حبشیان؛ فرزندی پس از دوازده سال انتظار",
    text: "رضا حبشیان، دانش‌آموز هشت‌ساله کلاس دوم، تک‌فرزند خانواده بود. مادرش گفته است که پس از دوازده سال انتظار، خداوند رضا را به آن‌ها هدیه کرده بود. پسری که تمام امید و دلخوشی خانواده بود و هنوز کودکی بیش نبود.",
    extra: "به روایت مادر رضا، ساعت ۱۱:۱۰ معلم او تماس گرفت و از خانواده خواست برای بردن فرزندشان به مدرسه بیایند. یازده دقیقه بعد، صدای انفجار شنیده شد. مادر و پدر برای رسیدن به مدرسه شتاب کردند؛ اما آن روز، زندگی خانواده برای همیشه تغییر کرد.",
  },
  {
    icon: "school-outline" as const,
    category: "روایت یک معلم",
    title: "گلنوش ناصری؛ معلمی که آن روز را به خاطر دارد",
    text: "گلنوش ناصری، معلم بازمانده مدرسه، از صبح نهم اسفند روایت کرده است. به گفته او، دانش‌آموزان روزه‌دار بودند و قرار بود برای روزه‌اولی‌ها جشن برگزار شود. زنگ تفریح به صدا درآمده بود و بچه‌ها در حیاط مدرسه بودند.",
    extra: "پس از انتشار خبر حمله به تهران، مدیر مدرسه از معلمان خواست با خانواده‌ها تماس بگیرند تا دانش‌آموزان را به خانه ببرند. ناصری مشغول تماس با خانواده‌ها بود که انفجارها رخ داد. او بعدها از دشواری بازگشت به کلاس‌هایی گفت که جای خالی بعضی از دانش‌آموزانشان برای همیشه باقی مانده است.",
  },
  {
    icon: "ribbon-outline" as const,
    category: "یاد معلمان شهید",
    title: "ملیحه نعیمی و زهره شهریاری",
    text: "در میان شهدای مدرسه، نام معلمانی نیز دیده می‌شود که روزهای خود را با آموزش و همراهی کودکان می‌گذراندند. ملیحه نعیمی، معلم پایه اول، و زهره شهریاری، از معلمان مدرسه که باردار بود، در حمله نهم اسفند به شهادت رسیدند.",
    extra: "نام این معلمان در کنار نام دانش‌آموزان شهید، بخشی از یاد و خاطره شجره طیبه میناب است؛ آموزگارانی که دیگر به کلاس درس بازنگشتند.",
  },
];

export default function ShajarehMinabScreen() {
  const router = useRouter();

  return (
    <View style={styles.container}>
      <StatusBar barStyle="light-content" />

      <ScrollView
        showsVerticalScrollIndicator={false}
        contentContainerStyle={styles.scrollContent}
      >
        <View style={styles.header}>
          <TouchableOpacity
            style={styles.backButton}
            onPress={() => router.back()}
            activeOpacity={0.8}
          >
            <Ionicons name="arrow-forward" size={23} color="#FFFFFF" />
          </TouchableOpacity>

          <View style={styles.headerIcon}>
            <Ionicons name="flower-outline" size={32} color="#FFFFFF" />
          </View>

          <Text style={styles.headerTitle}>
            یادمان شهدای شجره طیبه میناب
          </Text>

          <Text style={styles.headerSubtitle}>
            به یاد شهدای دانش‌آموز و فرهنگی
          </Text>
        </View>

        <View style={styles.photoCard}>
          <Image
          source={require("../../assets/images/minab.jpg")}
            style={styles.schoolImage}
            resizeMode="cover"
          />
          <Text style={styles.photoCaption}>
            یادمان مدرسه شجره طیبه ـ میناب
          </Text>
        </View>

        <View style={styles.introCard}>
          <View style={styles.introIcon}>
            <Ionicons name="heart" size={25} color="#9B5360" />
          </View>

          <Text style={styles.introTitle}>
            نهم اسفند؛ روزی که میناب داغدار شد
          </Text>

          <Text style={styles.introText}>
            نهم اسفند ۱۴۰۴، مدرسه شجره طیبه میناب مورد حمله ی موشکی آمریکایی-صهیونی 
            قرار گرفت. دانش‌آموزانی که برای آموختن به مدرسه رفته بودند و
            معلمانی که برای آموزش در کلاس‌هایشان حضور داشتند، قربانی این
            حمله شدند. این یادمان برای زنده نگه‌داشتن نام و خاطره شهدای
            آن روز و شنیده‌شدن صدای خانواده‌های داغدار آن‌هاست.
          </Text>
        </View>

        <SectionTitle
          icon="time-outline"
          title="روزشمار حادثه"
          subtitle="از صبح نهم اسفند تا روزهای پس از آن"
        />

        <View style={styles.timelineCard}>
          {timeline.map((item, index) => (
            <View key={item.date} style={styles.timelineRow}>
              <View style={styles.timelineSide}>
                <View style={styles.timelineDot} />
                {index !== timeline.length - 1 && (
                  <View style={styles.timelineLine} />
                )}
              </View>

              <View style={styles.timelineContent}>
                <Text style={styles.timelineDate}>{item.date}</Text>
                <Text style={styles.timelineTitle}>{item.title}</Text>
                <Text style={styles.bodyText}>{item.text}</Text>
              </View>
            </View>
          ))}
        </View>

        <SectionTitle
          icon="book-outline"
          title="خاطراتی از زبان خانواده‌ها و معلمان"
          subtitle="روایت‌هایی از زندگی شهدایی که هر کدام دنیایی از آرزو داشتند"
        />

        {stories.map((item) => (
          <View key={item.title} style={styles.storyCard}>
            <View style={styles.storyHeader}>
              <View style={styles.storyIcon}>
                <Ionicons name={item.icon} size={23} color="#286B49" />
              </View>

              <View style={styles.storyHeading}>
                <Text style={styles.storyCategory}>{item.category}</Text>
                <Text style={styles.storyTitle}>{item.title}</Text>
              </View>
            </View>

            <Text style={styles.bodyText}>{item.text}</Text>

            <View style={styles.storyDivider} />

            <Text style={styles.bodyText}>{item.extra}</Text>
          </View>
        ))}

        <View style={styles.remembranceCard}>
          <View style={styles.remembranceIcon}>
            <Ionicons name="ribbon-outline" size={27} color="#FFFFFF" />
          </View>

          <Text style={styles.remembranceTitle}>
            نامشان را فراموش نمی‌کنیم
          </Text>

          <Text style={styles.remembranceText}>
            پشت هر نام، کودکی با آرزوها و رویاهای خودش بود؛ فرزندی که
            خانواده‌اش چشم‌انتظار بازگشت او بودند و معلمی که شاگردانش
            دوستش داشتند. شهدای شجره طیبه میناب تنها یک عدد در گزارش‌ها
            نیستند؛ هر کدام نامی، خانواده‌ای و داستانی از زندگی دارند.
          </Text>

          <Text style={styles.remembranceClosing}>
            یاد و نام شهدای دانش‌آموز و فرهنگی میناب گرامی باد.
          </Text>
        </View>

        <View style={styles.messageCard}>
          <Ionicons name="scale-outline" size={29} color="#FFFFFF" />

          <Text style={styles.messageTitle}>
            دادخواهی برای شهدای میناب
          </Text>

          <Text style={styles.messageText}>
            روشن‌شدن حقیقت حادثه، بررسی مسئولیت عاملان حمله و پیگیری
            حقوق خانواده‌های شهدا، خواسته‌ای است که نباید فراموش شود.
            هیچ مدرسه‌ای نباید هدف حمله قرار بگیرد و هیچ خانواده‌ای
            نباید داغدار فرزند دانش‌آموز خود شود.
          </Text>
        </View>

        <View style={styles.footer}>
          <Ionicons name="leaf" size={23} color="#286B49" />
          <Text style={styles.footerTitle}>به توان مردم</Text>
          <Text style={styles.footerText}>پویش  برای ایران</Text>
        </View>
      </ScrollView>
    </View>
  );
}

function SectionTitle({
  icon,
  title,
  subtitle,
}: {
  icon: React.ComponentProps<typeof Ionicons>["name"];
  title: string;
  subtitle: string;
}) {
  return (
    <View style={styles.sectionHeader}>
      <View style={styles.sectionIcon}>
        <Ionicons name={icon} size={22} color="#286B49" />
      </View>

      <View style={styles.sectionHeading}>
        <Text style={styles.sectionTitle}>{title}</Text>
        <Text style={styles.sectionSubtitle}>{subtitle}</Text>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#F8F7F2",
  },

  scrollContent: {
    paddingBottom: 25,
  },

  header: {
    backgroundColor: "#174B39",
    paddingTop: 58,
    paddingBottom: 30,
    paddingHorizontal: 22,
    borderBottomLeftRadius: 28,
    borderBottomRightRadius: 28,
    alignItems: "center",
  },

  backButton: {
    position: "absolute",
    top: 54,
    right: 20,
    width: 42,
    height: 42,
    borderRadius: 14,
    backgroundColor: "#28654D",
    alignItems: "center",
    justifyContent: "center",
  },

  headerIcon: {
    width: 66,
    height: 66,
    borderRadius: 21,
    backgroundColor: "#28654D",
    alignItems: "center",
    justifyContent: "center",
    marginTop: 12,
    marginBottom: 13,
  },

  headerTitle: {
    color: "#FFFFFF",
    fontSize: 21,
    fontWeight: "bold",
    textAlign: "center",
  },

  headerSubtitle: {
    color: "#D5E4DA",
    fontSize: 12,
    marginTop: 8,
  },

  photoCard: {
    marginHorizontal: 20,
    marginTop: 20,
    backgroundColor: "#FFFFFF",
    borderRadius: 19,
    padding: 0,
    overflow: "hidden",
    borderWidth: 1,
    borderColor: "#E8ECE7",
  },

  schoolImage: {
    width: "100%",
    height: 245,
  },

  photoCaption: {
    color: "#254B39",
    textAlign: "center",
    fontSize: 13,
    fontWeight: "bold",
    paddingVertical: 13,
  },

  introCard: {
    marginHorizontal: 20,
    marginTop: 17,
    padding: 18,
    backgroundColor: "#F6EDEF",
    borderRadius: 18,
    alignItems: "flex-end",
  },

  introIcon: {
    width: 45,
    height: 45,
    borderRadius: 14,
    backgroundColor: "#F0DDE2",
    alignItems: "center",
    justifyContent: "center",
    marginBottom: 11,
  },

  introTitle: {
    color: "#874653",
    fontSize: 15,
    fontWeight: "bold",
    textAlign: "right",
    marginBottom: 9,
  },

  introText: {
    color: "#6F5960",
    fontSize: 12,
    lineHeight: 24,
    textAlign: "right",
  },

  sectionHeader: {
    marginHorizontal: 21,
    marginTop: 27,
    marginBottom: 13,
    flexDirection: "row-reverse",
    alignItems: "center",
    gap: 11,
  },

  sectionIcon: {
    width: 43,
    height: 43,
    borderRadius: 14,
    backgroundColor: "#E6EFE7",
    alignItems: "center",
    justifyContent: "center",
  },

  sectionHeading: {
    flex: 1,
    alignItems: "flex-end",
  },

  sectionTitle: {
    color: "#174B39",
    fontSize: 16,
    fontWeight: "bold",
    textAlign: "right",
  },

  sectionSubtitle: {
    color: "#89948B",
    fontSize: 10,
    marginTop: 4,
    textAlign: "right",
  },

  timelineCard: {
    marginHorizontal: 20,
    padding: 17,
    backgroundColor: "#FFFFFF",
    borderRadius: 18,
    borderWidth: 1,
    borderColor: "#E8ECE7",
  },

  timelineRow: {
    flexDirection: "row-reverse",
    minHeight: 105,
  },

  timelineSide: {
    width: 22,
    alignItems: "center",
  },

  timelineDot: {
    width: 11,
    height: 11,
    borderRadius: 6,
    backgroundColor: "#438363",
    marginTop: 5,
  },

  timelineLine: {
    width: 2,
    flex: 1,
    backgroundColor: "#DCE8DE",
    marginTop: 4,
    marginBottom: 2,
  },

  timelineContent: {
    flex: 1,
    alignItems: "flex-end",
    paddingBottom: 19,
  },

  timelineDate: {
    color: "#B17A35",
    fontSize: 11,
    fontWeight: "bold",
  },

  timelineTitle: {
    color: "#254B39",
    fontSize: 13,
    fontWeight: "bold",
    marginTop: 4,
    marginBottom: 5,
    textAlign: "right",
  },

  bodyText: {
    color: "#59675E",
    fontSize: 12,
    lineHeight: 23,
    textAlign: "right",
  },

  storyCard: {
    marginHorizontal: 20,
    marginBottom: 13,
    padding: 16,
    backgroundColor: "#FFFFFF",
    borderRadius: 18,
    borderWidth: 1,
    borderColor: "#E8ECE7",
  },

  storyHeader: {
    flexDirection: "row-reverse",
    alignItems: "center",
    gap: 10,
    marginBottom: 13,
  },

  storyIcon: {
    width: 43,
    height: 43,
    borderRadius: 13,
    backgroundColor: "#EAF1E9",
    alignItems: "center",
    justifyContent: "center",
  },

  storyHeading: {
    flex: 1,
    alignItems: "flex-end",
  },

  storyCategory: {
    color: "#B17A35",
    fontSize: 10,
    fontWeight: "bold",
    marginBottom: 4,
  },

  storyTitle: {
    color: "#254B39",
    fontSize: 13,
    fontWeight: "bold",
    textAlign: "right",
  },

  storyDivider: {
    height: 1,
    backgroundColor: "#EAEDE8",
    marginVertical: 13,
  },

  remembranceCard: {
    marginHorizontal: 20,
    marginTop: 10,
    padding: 19,
    backgroundColor: "#F2EBDD",
    borderRadius: 19,
    alignItems: "flex-end",
  },

  remembranceIcon: {
    width: 47,
    height: 47,
    borderRadius: 15,
    backgroundColor: "#B17A35",
    alignItems: "center",
    justifyContent: "center",
    marginBottom: 12,
  },

  remembranceTitle: {
    color: "#70552D",
    fontSize: 16,
    fontWeight: "bold",
    textAlign: "right",
    marginBottom: 9,
  },

  remembranceText: {
    color: "#76664D",
    fontSize: 12,
    lineHeight: 24,
    textAlign: "right",
  },

  remembranceClosing: {
    color: "#8B5C2C",
    fontSize: 12,
    fontWeight: "bold",
    lineHeight: 23,
    textAlign: "right",
    marginTop: 13,
  },

  messageCard: {
    marginHorizontal: 20,
    marginTop: 14,
    padding: 19,
    backgroundColor: "#174B39",
    borderRadius: 19,
    alignItems: "flex-end",
  },

  messageTitle: {
    color: "#FFFFFF",
    fontSize: 16,
    fontWeight: "bold",
    textAlign: "right",
    marginTop: 12,
    marginBottom: 9,
  },

  messageText: {
    color: "#DCE9DF",
    fontSize: 12,
    lineHeight: 24,
    textAlign: "right",
  },

  footer: {
    alignItems: "center",
    paddingTop: 27,
    paddingBottom: 12,
  },

  footerTitle: {
    color: "#174B39",
    fontSize: 15,
    fontWeight: "bold",
    marginTop: 7,
  },

  footerText: {
    color: "#879188",
    fontSize: 11,
    marginTop: 4,
  },
});
