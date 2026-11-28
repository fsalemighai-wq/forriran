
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

const biography = [
  { label: "نام کامل", value: "سیدعلی حسینی خامنه‌ای" },
  { label: "تاریخ تولد", value: "۲۹ فروردین ۱۳۱۸" },
  { label: "محل تولد", value: "مشهد، ایران" },
  { label: "نام پدر", value: "سیدجواد خامنه‌ای" },
  { label: "دوران ریاست‌جمهوری", value: "۱۳۶۰ تا ۱۳۶۸" },
  { label: "آغاز رهبری", value: "۱۳۶۸" },
  { label: "تاریخ شهادت", value: "۹ اسفند ۱۴۰۴" },
];

const memories = [
  {
    icon: "people-outline" as const,
    title: "حضور در میان زلزله‌زدگان فردوس",
    text: "در شهریور سال ۱۳۴۷، پس از وقوع زمین‌لرزه در منطقه فردوس، برای کمک به مردم آسیب‌دیده به این منطقه رفتند. حضور ایشان در فردوس حدود دو ماه ادامه داشت. در این مدت، علاوه بر پیگیری کمک‌رسانی و سامان‌دهی نیروهای مردمی، از نزدیک با شرایط زندگی خانواده‌های آسیب‌دیده آشنا شدند و در جمع مردم حضور پیدا کردند.",
  },
  {
    icon: "hand-left-outline" as const,
    title: "کمک‌رسانی با حفظ کرامت مردم",
    text: "در روایت‌هایی که از روزهای امدادرسانی فردوس نقل شده، به شیوه توزیع کمک‌ها نیز اشاره شده است. از جمله اینکه غذا را با وسیله‌ای دستی به محل استقرار خانواده‌ها می‌رساندند تا مردم برای دریافت آن در صف‌های طولانی منتظر نمانند. این خاطره، توجه به شأن و احترام خانواده‌های آسیب‌دیده را نشان می‌دهد.",
  },
  {
    icon: "home-outline" as const,
    title: "ساخت سرپناه برای خانواده‌ها",
    text: "از دیگر روایت‌های مربوط به حضور در فردوس، تلاش برای فراهم کردن سرپناه خانواده‌های زلزله‌زده است. در این روایت‌ها از ساخت حدود ۶۰ اتاق با مشارکت نیروهای محلی یاد شده است؛ اقدامی برای اینکه خانواده‌های آسیب‌دیده پیش از رسیدن فصل سرما، محل مناسبی برای اقامت داشته باشند.",
  },
  {
    icon: "school-outline" as const,
    title: "بازگشت به مشهد برای همراهی با پدر",
    text: "در سال ۱۳۴۳، به دلیل مشکل بینایی پدر و نیاز او به همراهی و کمک، از قم به مشهد بازگشتند. پس از بازگشت نیز مسیر تحصیل و فعالیت علمی خود را ادامه دادند و در جلسات درس حوزه علمیه مشهد شرکت کردند. این بخش از زندگی ایشان، پیوند مسئولیت خانوادگی و ادامه مسیر علمی را نشان می‌دهد.",
  },
  {
    icon: "book-outline" as const,
    title: "توجه به ادبیات و محافل شعر",
    text: "علاقه به ادبیات، شعر و داستان در زندگی ایشان جایگاه ویژه‌ای داشت. در دوران جوانی با فضای ادبی مشهد آشنا بودند و در محافل شعر و ادبیات حضور پیدا می‌کردند. آشنایی با آثار ادبی و توجه به زبان و ادبیات فارسی، بخشی از علایق فرهنگی ایشان بود.",
  },
  {
    icon: "chatbubbles-outline" as const,
    title: "ارتباط با جوانان و دانشجویان",
    text: "در سال‌های فعالیت علمی و اجتماعی، جلسات سخنرانی و تفسیر قرآن ایشان در مشهد با حضور جوانان و دانشجویان همراه بود. این جلسات فرصتی برای طرح پرسش‌های فکری، گفت‌وگو درباره مسائل اجتماعی و آشنایی نسل جوان با مباحث دینی و فرهنگی فراهم می‌کرد.",
  },
];

const speeches = [
  {
    icon: "flag-outline" as const,
    title: "هویت ملی و ریشه‌های فرهنگی ایران",
    text: "در سخنرانی‌های مربوط به هویت ملی، بر اهمیت شناخت تاریخ، فرهنگ، زبان، باورها و ریشه‌های مشترک مردم ایران تأکید شده است. در این نگاه، هویت ملی تنها به یک عامل محدود نمی‌شود، بلکه مجموعه‌ای از پیشینه تاریخی، فرهنگ و ارزش‌های مشترک یک ملت را در بر می‌گیرد.",
    date: "دیدار با دانشگاهیان سمنان ـ ۱۸ آبان ۱۳۸۵",
  },
  {
    icon: "people-outline" as const,
    title: "مردم و نقش آنان در سرنوشت کشور",
    text: "یکی از محورهای تکرارشونده در سخنرانی‌ها، نقش مردم در پیشرفت و اداره کشور است. مشارکت اجتماعی، مسئولیت‌پذیری، حضور آگاهانه در جامعه و توجه به منافع عمومی از موضوعاتی هستند که در این سخنان مورد توجه قرار گرفته‌اند.",
    date: "از محورهای سخنرانی‌های اجتماعی و عمومی",
  },
  {
    icon: "school-outline" as const,
    title: "جوانان، دانش‌آموزان و آینده ایران",
    text: "در سخنرانی‌های مرتبط با نسل جوان، بر اهمیت علم‌آموزی، تلاش، خلاقیت، خودباوری و مسئولیت‌پذیری تأکید شده است. جوانان و نوجوانان به‌عنوان بخشی اثرگذار در آینده کشور مورد توجه قرار گرفته‌اند.",
    date: "از محورهای دیدارهای دانش‌آموزی و دانشگاهی",
  },
  {
    icon: "earth-outline" as const,
    title: "پیشرفت کشور و منافع ملی",
    text: "در سخنانی درباره منافع ملی، بر ضرورت تصمیم‌گیری با توجه به هویت تاریخی و فرهنگی ایران و تلاش برای پیشرفت کشور تأکید شده است. توجه به ظرفیت‌های داخلی، استفاده از دانش و تجربه و پرهیز از اختلاف‌هایی که به منافع عمومی آسیب می‌زنند، از موضوعات این سخنرانی‌هاست.",
    date: "دیدار با مسئولان ـ ۲۲ خرداد ۱۳۹۶",
  },
  {
    icon: "heart-outline" as const,
    title: "همبستگی و وحدت اجتماعی",
    text: "همدلی میان مردم، حفظ انسجام اجتماعی و همکاری برای حل مسائل کشور از موضوعات مطرح‌شده در سخنرانی‌های مختلف بوده است. این موضوع با مفاهیمی مانند کمک به یکدیگر، توجه به نیازمندان و مشارکت در فعالیت‌های اجتماعی ارتباط دارد.",
    date: "از محورهای سخنرانی‌های عمومی",
  },
  {
    icon: "library-outline" as const,
    title: "کتاب، آگاهی و رشد فکری",
    text: "در سخنرانی‌های فرهنگی، کتاب‌خوانی و افزایش آگاهی عمومی مورد توجه قرار گرفته است. مطالعه کتاب‌های مفید، گسترش کتابخانه‌ها و فراهم کردن فرصت دسترسی به منابع علمی و ادبی، از موضوعاتی است که در این زمینه مطرح شده است.",
    date: "از محورهای سخنرانی‌های فرهنگی",
  },
];

const books = [
  {
    title: "طرح کلی اندیشه اسلامی در قرآن",
    description: "اثری درباره مفاهیم و موضوعات بنیادین اندیشه اسلامی بر پایه آیات قرآن",
  },
  {
    title: "پیشوای صادق",
    description: "اثری درباره سیره و شیوه زندگی امام جعفر صادق (ع)",
  },
  {
    title: "از ژرفای نماز",
    description: "نگاهی به جایگاه نماز و مفاهیم آن",
  },
  {
    title: "صلح امام حسن (ع)",
    description: "ترجمه کتابی درباره زندگی و صلح امام حسن (ع)",
  },
  {
    title: "آینده در قلمرو اسلام",
    description: "ترجمه اثری درباره آینده جوامع اسلامی",
  },
  {
    title: "صبر",
    description: "اثری درباره مفهوم و جایگاه صبر",
  },
];

const timeline = [
  {
    year: "۱۳۱۸",
    title: "تولد در مشهد",
    text: "در خانواده‌ای روحانی در شهر مشهد متولد شدند.",
  },
  {
    year: "دهه ۱۳۳۰",
    title: "تحصیل علوم دینی",
    text: "در مشهد و قم به تحصیل علوم دینی و حضور در جلسات درس استادان حوزه پرداختند.",
  },
  {
    year: "۱۳۴۱",
    title: "آغاز فعالیت‌های مبارزاتی",
    text: "با آغاز نهضت امام خمینی، فعالیت‌های سیاسی و مبارزاتی ایشان گسترش یافت.",
  },
  {
    year: "۱۳۴۷",
    title: "حضور در منطقه فردوس",
    text: "برای کمک‌رسانی به مردم زلزله‌زده به فردوس رفتند و حدود دو ماه در آن منطقه حضور داشتند.",
  },
  {
    year: "۱۳۶۰",
    title: "انتخاب به ریاست‌جمهوری",
    text: "به عنوان رئیس‌جمهور ایران انتخاب شدند.",
  },
  {
    year: "۱۳۶۸",
    title: "آغاز دوران رهبری",
    text: "پس از درگذشت امام خمینی، از سوی مجلس خبرگان به رهبری انتخاب شدند.",
  },
  {
    year: "۱۴۰۴",
    title: "شهادت",
    text: "در نهم اسفند ۱۴۰۴ به شهادت رسیدند.",
  },
];

export default function RahbarShahidScreen() {
  const router = useRouter();

  return (
    <View style={styles.container}>
      <StatusBar barStyle="dark-content" />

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
            <Ionicons name="ribbon-outline" size={31} color="#FFFFFF" />
          </View>

          <Text style={styles.headerTitle}>یاد رهبر شهید</Text>
          <Text style={styles.headerSubtitle}>
            نگاهی به زندگی، خاطرات، آثار و دیدگاه‌ها
          </Text>
        </View>

        <View style={styles.photoCard}>
          <Image
            source={require("../../assets/images/rahbar.jpg")}
            style={styles.rahbarImage}
            resizeMode="cover"
          />
          <Text style={styles.photoCaption}>
            آیت‌الله سیدعلی حسینی خامنه‌ای
          </Text>
        </View>

        <SectionTitle
          icon="person-outline"
          title="زندگی‌نامه"
          subtitle="اطلاعات فردی و مهم‌ترین مقاطع زندگی"
        />

        <View style={styles.infoCard}>
          {biography.map((item, index) => (
            <View
              key={item.label}
              style={[
                styles.infoRow,
                index === biography.length - 1 && styles.noBorder,
              ]}
            >
              <Text style={styles.infoCombined}>
                <Text style={styles.infoLabel}>{item.label}: </Text>
                <Text style={styles.infoValue}>{item.value}</Text>
              </Text>
            </View>
          ))}
        </View>

        <View style={styles.introCard}>
          <Text style={styles.introTitle}>درباره دوران زندگی</Text>
          <Text style={styles.bodyText}>
            سیدعلی حسینی خامنه‌ای در ۲۹ فروردین ۱۳۱۸ در مشهد متولد شدند.
            تحصیلات دینی را از کودکی آغاز کردند و در ادامه در حوزه‌های علمیه
            مشهد و قم به تحصیل پرداختند. فعالیت‌های علمی، فرهنگی و سیاسی ایشان
            در دهه‌های بعد ادامه یافت و بخش‌های مختلفی از تاریخ معاصر ایران را
            دربر گرفت.
          </Text>
        </View>

        <SectionTitle
          icon="time-outline"
          title="مروری بر زندگی"
          subtitle="رویدادهای مهم در گذر زمان"
        />

        <View style={styles.timelineCard}>
          {timeline.map((item, index) => (
            <View key={item.year} style={styles.timelineRow}>
              <View style={styles.timelineSide}>
                <View style={styles.timelineDot} />
                {index !== timeline.length - 1 && (
                  <View style={styles.timelineLine} />
                )}
              </View>

              <View style={styles.timelineContent}>
                <Text style={styles.timelineYear}>{item.year}</Text>
                <Text style={styles.timelineTitle}>{item.title}</Text>
                <Text style={styles.timelineText}>{item.text}</Text>
              </View>
            </View>
          ))}
        </View>

        <SectionTitle
          icon="book-outline"
          title="علاقه به کتاب و مطالعه"
          subtitle="نگاهی به فعالیت‌های علمی و ادبی"
        />

        <View style={styles.readingCard}>
          <View style={styles.readingIcon}>
            <Ionicons name="library-outline" size={31} color="#286B49" />
          </View>
          <Text style={styles.bodyText}>
            مطالعه و کتاب در زندگی ایشان جایگاه مهمی داشت. علاقه به شعر،
            ادبیات فارسی، داستان و رمان از دوران جوانی در زندگی ایشان دیده
            می‌شد. در کنار مطالعه، به نوشتن، تحقیق و ترجمه نیز می‌پرداختند.
            توجه به کتاب‌خوانی و ترویج مطالعه در میان مردم، به‌ویژه جوانان،
            از موضوعاتی بود که در سخنرانی‌های فرهنگی ایشان نیز مطرح می‌شد.
          </Text>
        </View>

        <Text style={styles.subSectionTitle}>برخی از آثار و ترجمه‌ها</Text>

        <View style={styles.booksGrid}>
          {books.map((book, index) => (
            <View key={book.title} style={styles.bookCard}>
              <View style={styles.bookNumber}>
                <Text style={styles.bookNumberText}>{index + 1}</Text>
              </View>
              <Text style={styles.bookTitle}>{book.title}</Text>
              <Text style={styles.bookDescription}>{book.description}</Text>
            </View>
          ))}
        </View>

        <SectionTitle
          icon="albums-outline"
          title="خاطرات و روایت‌های زندگی"
          subtitle="بخش‌هایی از تجربه‌ها و خاطرات نقل‌شده"
        />

        {memories.map((memory) => (
          <View key={memory.title} style={styles.memoryCard}>
            <View style={styles.memoryHeader}>
              <View style={styles.memoryIcon}>
                <Ionicons name={memory.icon} size={24} color="#286B49" />
              </View>
              <View style={styles.memoryTitleBox}>
                <Text style={styles.memoryTitle}>{memory.title}</Text>
              </View>
            </View>
            <Text style={styles.bodyText}>{memory.text}</Text>
          </View>
        ))}

        <SectionTitle
          icon="megaphone-outline"
          title="سخنرانی‌ها و دیدگاه‌ها"
          subtitle="موضوعاتی درباره ایران، مردم و آینده کشور"
        />

        <View style={styles.speechIntro}>
          <Text style={styles.bodyText}>
            در سخنرانی‌های مختلف، موضوعاتی مانند هویت ملی، جایگاه مردم،
            پیشرفت ایران، مسئولیت نسل جوان، وحدت اجتماعی و اهمیت علم و آگاهی
            مطرح شده‌اند. در ادامه با برخی از این محورهای فکری آشنا می‌شوید.
          </Text>
        </View>

        {speeches.map((speech) => (
          <View key={speech.title} style={styles.speechCard}>
            <View style={styles.speechHeader}>
              <View style={styles.speechIcon}>
                <Ionicons name={speech.icon} size={23} color="#286B49" />
              </View>
              <View style={styles.speechTitleBox}>
                <Text style={styles.speechTitle}>{speech.title}</Text>
              </View>
            </View>

            <Text style={styles.bodyText}>{speech.text}</Text>
            <View style={styles.speechDate}>
              <Ionicons name="calendar-outline" size={14} color="#8B7858" />
              <Text style={styles.speechDateText}>{speech.date}</Text>
            </View>
          </View>
        ))}

        <View style={styles.projectConnection}>
          <View style={styles.projectIcon}>
            <Ionicons name="leaf-outline" size={27} color="#FFFFFF" />
          </View>
          <Text style={styles.projectTitle}>پیوند با پویش نهال امید</Text>
          <Text style={styles.projectText}>
            مفاهیمی مانند مشارکت مردم، همدلی اجتماعی، توجه به نسل جوان،
            گسترش آگاهی و تلاش برای پیشرفت ایران، با موضوعات اصلی پویش نهال
            امید ارتباط دارند. در این مسیر، هر یک از شما می‌توانید با
            مسئولیت‌پذیری، یادگیری و همکاری در فعالیت‌های اجتماعی، در ساختن
            جامعه‌ای آگاه‌تر و توانمندتر نقش داشته باشید.
          </Text>
        </View>

        <View style={styles.footer}>
          <Ionicons name="leaf" size={22} color="#286B49" />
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
    paddingBottom: 29,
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
    width: 65,
    height: 65,
    borderRadius: 21,
    backgroundColor: "#28654D",
    alignItems: "center",
    justifyContent: "center",
    marginTop: 12,
    marginBottom: 13,
  },
  headerTitle: {
    color: "#FFFFFF",
    fontSize: 23,
    fontWeight: "bold",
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
  rahbarImage: {
    width: "100%",
    height: 260,
    borderRadius: 18,
  },
  photoCaption: {
    color: "#254B39",
    textAlign: "center",
    fontSize: 13,
    fontWeight: "bold",
    marginTop: 12,
    marginBottom: 13,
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
    fontSize: 17,
    fontWeight: "bold",
    textAlign: "right",
  },
  sectionSubtitle: {
    color: "#89948B",
    fontSize: 10,
    marginTop: 4,
    textAlign: "right",
  },
  infoCard: {
    marginHorizontal: 20,
    backgroundColor: "#FFFFFF",
    borderRadius: 18,
    paddingHorizontal: 15,
    paddingVertical: 5,
    borderWidth: 1,
    borderColor: "#E8ECE7",
  },
  infoRow: {
    minHeight: 49,
    justifyContent: "center",
    borderBottomWidth: 1,
    borderBottomColor: "#EEF0EC",
    paddingVertical: 10,
  },
  infoCombined: {
    textAlign: "right",
    writingDirection: "rtl",
    fontSize: 12,
    lineHeight: 21,
  },
  infoLabel: {
    color: "#7C8980",
    fontSize: 11,
    fontWeight: "600",
  },
  infoValue: {
    color: "#254B39",
    fontSize: 12,
    fontWeight: "bold",
  },
  noBorder: {
    borderBottomWidth: 0,
  },
  introCard: {
    marginHorizontal: 20,
    marginTop: 13,
    padding: 17,
    backgroundColor: "#EAF1E9",
    borderRadius: 17,
  },
  introTitle: {
    color: "#286B49",
    fontSize: 14,
    fontWeight: "bold",
    textAlign: "right",
    marginBottom: 9,
  },
  bodyText: {
    color: "#59675E",
    fontSize: 12,
    lineHeight: 23,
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
    minHeight: 87,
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
    paddingBottom: 16,
  },
  timelineYear: {
    color: "#B17A35",
    fontSize: 11,
    fontWeight: "bold",
  },
  timelineTitle: {
    color: "#254B39",
    fontSize: 13,
    fontWeight: "bold",
    marginTop: 3,
  },
  timelineText: {
    color: "#829087",
    fontSize: 11,
    lineHeight: 19,
    textAlign: "right",
    marginTop: 4,
  },
  readingCard: {
    marginHorizontal: 20,
    padding: 17,
    backgroundColor: "#FFFFFF",
    borderRadius: 18,
    borderWidth: 1,
    borderColor: "#E8ECE7",
  },
  readingIcon: {
    width: 49,
    height: 49,
    borderRadius: 15,
    backgroundColor: "#EAF1E9",
    alignItems: "center",
    justifyContent: "center",
    marginBottom: 12,
    alignSelf: "flex-end",
  },
  subSectionTitle: {
    color: "#286B49",
    fontSize: 13,
    fontWeight: "bold",
    textAlign: "right",
    marginHorizontal: 22,
    marginTop: 18,
    marginBottom: 11,
  },
  booksGrid: {
    marginHorizontal: 20,
    flexDirection: "row-reverse",
    flexWrap: "wrap",
    justifyContent: "space-between",
  },
  bookCard: {
    width: "48.5%",
    backgroundColor: "#FFFFFF",
    borderRadius: 15,
    padding: 13,
    marginBottom: 10,
    borderWidth: 1,
    borderColor: "#E8ECE7",
    minHeight: 125,
    alignItems: "flex-end",
  },
  bookNumber: {
    width: 27,
    height: 27,
    borderRadius: 9,
    backgroundColor: "#EAF1E9",
    alignItems: "center",
    justifyContent: "center",
    marginBottom: 9,
  },
  bookNumberText: {
    color: "#286B49",
    fontSize: 11,
    fontWeight: "bold",
  },
  bookTitle: {
    color: "#254B39",
    fontSize: 12,
    fontWeight: "bold",
    textAlign: "right",
    lineHeight: 19,
  },
  bookDescription: {
    color: "#879188",
    fontSize: 10,
    textAlign: "right",
    lineHeight: 17,
    marginTop: 5,
  },
  memoryCard: {
    marginHorizontal: 20,
    marginBottom: 11,
    padding: 16,
    backgroundColor: "#FFFFFF",
    borderRadius: 18,
    borderWidth: 1,
    borderColor: "#E8ECE7",
  },
  memoryHeader: {
    flexDirection: "row-reverse",
    alignItems: "center",
    marginBottom: 11,
    gap: 10,
  },
  memoryIcon: {
    width: 43,
    height: 43,
    borderRadius: 13,
    backgroundColor: "#EAF1E9",
    alignItems: "center",
    justifyContent: "center",
  },
  memoryTitleBox: {
    flex: 1,
    alignItems: "flex-end",
  },
  memoryTitle: {
    color: "#254B39",
    fontSize: 13,
    fontWeight: "bold",
    textAlign: "right",
  },
  speechIntro: {
    marginHorizontal: 20,
    padding: 16,
    backgroundColor: "#EAF1E9",
    borderRadius: 16,
    marginBottom: 12,
  },
  speechCard: {
    marginHorizontal: 20,
    marginBottom: 11,
    padding: 16,
    backgroundColor: "#FFFFFF",
    borderRadius: 18,
    borderWidth: 1,
    borderColor: "#E8ECE7",
  },
  speechHeader: {
    flexDirection: "row-reverse",
    alignItems: "center",
    gap: 10,
    marginBottom: 11,
  },
  speechIcon: {
    width: 42,
    height: 42,
    borderRadius: 13,
    backgroundColor: "#EAF1E9",
    alignItems: "center",
    justifyContent: "center",
  },
  speechTitleBox: {
    flex: 1,
    alignItems: "flex-end",
  },
  speechTitle: {
    color: "#254B39",
    fontSize: 13,
    fontWeight: "bold",
    textAlign: "right",
  },
  speechDate: {
    flexDirection: "row-reverse",
    alignItems: "center",
    gap: 5,
    marginTop: 12,
    paddingTop: 10,
    borderTopWidth: 1,
    borderTopColor: "#EEF0EC",
  },
  speechDateText: {
    color: "#8B7858",
    fontSize: 10,
  },
  projectConnection: {
    marginHorizontal: 20,
    marginTop: 15,
    padding: 19,
    backgroundColor: "#174B39",
    borderRadius: 19,
    alignItems: "flex-end",
  },
  projectIcon: {
    width: 47,
    height: 47,
    borderRadius: 15,
    backgroundColor: "#28654D",
    alignItems: "center",
    justifyContent: "center",
    marginBottom: 12,
  },
  projectTitle: {
    color: "#FFFFFF",
    fontSize: 16,
    fontWeight: "bold",
    textAlign: "right",
    marginBottom: 9,
  },
  projectText: {
    color: "#DCE9DF",
    fontSize: 12,
    lineHeight: 23,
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
