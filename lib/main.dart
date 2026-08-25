import 'dart:convert';
import 'package:flutter/material.dart';
import 'package:http/http.dart' as http;

void main() => runApp(const SmartMarketApp());

class SmartMarketApp extends StatelessWidget {
  const SmartMarketApp({super.key});

  @override
  Widget build(BuildContext context) => MaterialApp(
        debugShowCheckedModeBanner: false,
        title: 'Smart Agriculture Market',
        theme: ThemeData(
          useMaterial3: true,
          colorScheme: ColorScheme.fromSeed(
            seedColor: const Color(0xFF1F5B32),
            brightness: Brightness.light,
            surface: Colors.white,
          ),
          scaffoldBackgroundColor: Colors.white,
          appBarTheme: const AppBarTheme(
            backgroundColor: Colors.white,
            foregroundColor: Color(0xFF1A251C),
            elevation: 0,
            surfaceTintColor: Colors.transparent,
          ),
          inputDecorationTheme: InputDecorationTheme(
            filled: true,
            fillColor: Colors.white,
            labelStyle: const TextStyle(color: Color(0xFF506052)),
            border: OutlineInputBorder(
              borderRadius: BorderRadius.circular(10),
              borderSide: const BorderSide(color: Color(0xFFD8DDD2)),
            ),
          ),
        ),
        home: const MarketHomePage(),
      );
}

class Crop {
  final String name, category, emoji, trend, market, city;
  final int price;

  const Crop(this.name, this.category, this.emoji, this.price, this.trend,
      this.market, this.city);
}

class MandiRecord {
  final String state;
  final String district;
  final String market;
  final String commodity;
  final String variety;
  final String arrivalDate;
  final double minPrice;
  final double maxPrice;
  final double modalPrice;
  final String trend;
  final double changePercent;
  final String demand;
  final double arrivalQuantity;

  const MandiRecord({
    required this.state,
    required this.district,
    required this.market,
    required this.commodity,
    required this.variety,
    required this.arrivalDate,
    required this.minPrice,
    required this.maxPrice,
    required this.modalPrice,
    required this.trend,
    required this.changePercent,
    required this.demand,
    required this.arrivalQuantity,
  });

  factory MandiRecord.fromJson(Map<String, dynamic> json) {
    return MandiRecord(
      state: json['state']?.toString() ?? '',
      district: json['district']?.toString() ?? '',
      market: json['mandi']?.toString() ?? '',
      commodity: json['cropName']?.toString() ?? '',
      variety: 'Not listed',
      arrivalDate: json['updatedOn']?.toString() ?? '',
      minPrice: (json['minPrice'] as num?)?.toDouble() ?? 0,
      maxPrice: (json['maxPrice'] as num?)?.toDouble() ?? 0,
      modalPrice: (json['modalPrice'] as num?)?.toDouble() ?? 0,
      trend: json['trend']?.toString() ?? 'Stable',
      changePercent: (json['changePercent'] as num?)?.toDouble() ?? 0,
      demand: json['demand']?.toString() ?? '',
      arrivalQuantity: (json['arrivalQuantity'] as num?)?.toDouble() ?? 0,
    );
  }
}

class MandiApiService {
  static const String baseUrl = 'http://127.0.0.1:8000';

  Future<List<MandiRecord>> search({required String commodity}) async {
    final uri = Uri.parse(
      '$baseUrl/api/mandi/prices'
      '?cropName=${Uri.encodeQueryComponent(commodity)}'
      '&sort=price-high',
    );

    final response = await http.get(
      uri,
      headers: {'Accept': 'application/json'},
    ).timeout(const Duration(seconds: 15));

    if (response.statusCode != 200) {
      throw Exception(
        'KisanSetu backend returned HTTP ${response.statusCode}',
      );
    }

    final body = jsonDecode(response.body) as Map<String, dynamic>;

    if (body['success'] != true) {
      throw Exception(
        body['message']?.toString() ?? 'Backend request failed',
      );
    }

    final data = body['data'] as List<dynamic>? ?? [];

    return data
        .map((item) => MandiRecord.fromJson(item as Map<String, dynamic>))
        .where((record) => record.modalPrice > 0)
        .toList();
  }
}

class MarketHomePage extends StatefulWidget {
  const MarketHomePage({super.key});

  @override
  State<MarketHomePage> createState() => _MarketHomePageState();
}

class _MarketHomePageState extends State<MarketHomePage> {
  final searchController = TextEditingController();
  final quantityController = TextEditingController();
  final locationController = TextEditingController();
  String selectedCategory = 'All';
  Crop? selectedCrop;
  MandiRecord? selectedMandi;
  bool isLoading = false;
  final mandiApi = MandiApiService();

  // Agricultural products only. No packaged foods, dairy, eggs, fish, or meat.
  final List<Crop> crops = const [
    Crop('Onion', 'Vegetables', '🧅', 2450, 'Increasing', 'Lasalgaon APMC', 'Nashik'),
    Crop('Tomato', 'Vegetables', '🍅', 1800, 'Decreasing', 'Pimpalgaon APMC', 'Nashik'),
    Crop('Potato', 'Vegetables', '🥔', 1650, 'Stable', 'Vashi APMC', 'Mumbai'),
    Crop('Cabbage', 'Vegetables', '🥬', 1200, 'Stable', 'Pune APMC', 'Pune'),
    Crop('Cauliflower', 'Vegetables', '🥦', 1600, 'Increasing', 'Pune APMC', 'Pune'),
    Crop('Spinach', 'Vegetables', '🥬', 900, 'Stable', 'Nashik APMC', 'Nashik'),
    Crop('Brinjal', 'Vegetables', '🍆', 1900, 'Increasing', 'Vashi APMC', 'Mumbai'),
    Crop('Okra', 'Vegetables', '🫛', 2800, 'Increasing', 'Pune APMC', 'Pune'),
    Crop('Capsicum', 'Vegetables', '🫑', 3200, 'Decreasing', 'Vashi APMC', 'Mumbai'),
    Crop('Bottle Gourd', 'Vegetables', '🥒', 1400, 'Stable', 'Nashik APMC', 'Nashik'),
    Crop('Bitter Gourd', 'Vegetables', '🥒', 2600, 'Increasing', 'Pune APMC', 'Pune'),
    Crop('Carrot', 'Vegetables', '🥕', 2100, 'Stable', 'Vashi APMC', 'Mumbai'),
    Crop('Banana', 'Fruits', '🍌', 1800, 'Stable', 'Jalgaon APMC', 'Jalgaon'),
    Crop('Mango', 'Fruits', '🥭', 6500, 'Increasing', 'Vashi APMC', 'Mumbai'),
    Crop('Apple', 'Fruits', '🍎', 9000, 'Stable', 'Pune APMC', 'Pune'),
    Crop('Grapes', 'Fruits', '🍇', 5500, 'Decreasing', 'Nashik APMC', 'Nashik'),
    Crop('Orange', 'Fruits', '🍊', 4200, 'Increasing', 'Nagpur APMC', 'Nagpur'),
    Crop('Pomegranate', 'Fruits', '🍎', 8000, 'Stable', 'Nashik APMC', 'Nashik'),
    Crop('Papaya', 'Fruits', '🍈', 2500, 'Decreasing', 'Pune APMC', 'Pune'),
    Crop('Guava', 'Fruits', '🍐', 3600, 'Stable', 'Vashi APMC', 'Mumbai'),
    Crop('Wheat', 'Grains', '🌾', 2275, 'Increasing', 'Nagpur APMC', 'Nagpur'),
    Crop('Rice', 'Grains', '🍚', 3500, 'Stable', 'Pune APMC', 'Pune'),
    Crop('Maize', 'Grains', '🌽', 2050, 'Decreasing', 'Nashik APMC', 'Nashik'),
    Crop('Jowar', 'Grains', '🌾', 2850, 'Increasing', 'Solapur APMC', 'Solapur'),
    Crop('Bajra', 'Grains', '🌾', 2400, 'Stable', 'Nashik APMC', 'Nashik'),
    Crop('Ragi', 'Grains', '🌾', 3800, 'Increasing', 'Pune APMC', 'Pune'),
    Crop('Barley', 'Grains', '🌾', 2100, 'Stable', 'Nagpur APMC', 'Nagpur'),
    Crop('Chickpea', 'Pulses', '🫘', 5800, 'Increasing', 'Latur APMC', 'Latur'),
    Crop('Tur Dal', 'Pulses', '🫘', 7200, 'Stable', 'Nagpur APMC', 'Nagpur'),
    Crop('Moong', 'Pulses', '🫘', 8400, 'Increasing', 'Akola APMC', 'Akola'),
    Crop('Urad', 'Pulses', '🫘', 7600, 'Decreasing', 'Latur APMC', 'Latur'),
    Crop('Masoor', 'Pulses', '🫘', 6500, 'Stable', 'Pune APMC', 'Pune'),
    Crop('Green Gram', 'Pulses', '🫘', 8000, 'Increasing', 'Akola APMC', 'Akola'),
    Crop('Dry Chilli', 'Spices', '🌶️', 12000, 'Increasing', 'Sangli APMC', 'Sangli'),
    Crop('Turmeric', 'Spices', '🟡', 10500, 'Stable', 'Sangli APMC', 'Sangli'),
    Crop('Coriander', 'Spices', '🌿', 7500, 'Decreasing', 'Nashik APMC', 'Nashik'),
    Crop('Ginger', 'Spices', '🫚', 6000, 'Increasing', 'Vashi APMC', 'Mumbai'),
    Crop('Garlic', 'Spices', '🧄', 9000, 'Stable', 'Lasalgaon APMC', 'Nashik'),
    Crop('Cumin', 'Spices', '🌿', 22000, 'Increasing', 'Pune APMC', 'Pune'),
    Crop('Soybean', 'Oilseeds', '🫘', 4650, 'Increasing', 'Akola APMC', 'Akola'),
    Crop('Groundnut', 'Oilseeds', '🥜', 6100, 'Stable', 'Latur APMC', 'Latur'),
    Crop('Sesame', 'Oilseeds', '🌱', 11000, 'Increasing', 'Jalgaon APMC', 'Jalgaon'),
    Crop('Sunflower', 'Oilseeds', '🌻', 5200, 'Decreasing', 'Solapur APMC', 'Solapur'),
    Crop('Mustard', 'Oilseeds', '🌱', 5900, 'Stable', 'Nagpur APMC', 'Nagpur'),
    Crop('Sugarcane', 'Other Crops', '🎋', 315, 'Stable', 'Kolhapur APMC', 'Kolhapur'),
    Crop('Cotton', 'Other Crops', '☁️', 6900, 'Increasing', 'Yavatmal APMC', 'Yavatmal'),
    Crop('Tea', 'Other Crops', '🍃', 18000, 'Stable', 'Guwahati Tea Market', 'Guwahati'),
    Crop('Coffee', 'Other Crops', '☕', 22000, 'Increasing', 'Chikkamagaluru Market', 'Chikkamagaluru'),
  ];

  List<String> get categories => ['All', ...{for (final crop in crops) crop.category}];

  List<Crop> get filteredCrops {
    final query = searchController.text.trim().toLowerCase();
    return crops.where((crop) {
      final matchesCategory = selectedCategory == 'All' || crop.category == selectedCategory;
      final matchesSearch = query.isEmpty ||
          crop.name.toLowerCase().contains(query) ||
          crop.category.toLowerCase().contains(query) ||
          crop.city.toLowerCase().contains(query);
      return matchesCategory && matchesSearch;
    }).toList();
  }

  Future<void> recommendMarket() async {
    final commodity = searchController.text.trim();
    if (commodity.isEmpty) {
      ScaffoldMessenger.of(context).showSnackBar(
        const SnackBar(content: Text('Enter an agricultural product first.')),
      );
      return;
    }

    setState(() => isLoading = true);
    try {
      final allRecords = await mandiApi.search(commodity: commodity);
      final location = locationController.text.trim().toLowerCase();
      final nearbyRecords = allRecords.where((record) =>
          location.isEmpty ||
          record.district.toLowerCase().contains(location) ||
          record.market.toLowerCase().contains(location)).toList();
      final recordsToCompare = nearbyRecords.isNotEmpty ? nearbyRecords : allRecords;
      recordsToCompare.sort((a, b) => b.modalPrice.compareTo(a.modalPrice));

      if (!mounted) return;
      setState(() {
        selectedMandi = recordsToCompare.isEmpty ? null : recordsToCompare.first;
        selectedCrop = null;
      });
      if (recordsToCompare.isEmpty) {
        ScaffoldMessenger.of(context).showSnackBar(
          const SnackBar(content: Text('No current government mandi record was found.')),
        );
      }
    } catch (error) {
      if (!mounted) return;
      ScaffoldMessenger.of(context).showSnackBar(SnackBar(content: Text(error.toString())));
    } finally {
      if (mounted) setState(() => isLoading = false);
    }
  }

  Color trendColor(String trend) => switch (trend) {
        'Increasing' => Colors.green,
        'Decreasing' => Colors.red,
        _ => Colors.orange,
      };

  IconData trendIcon(String trend) => switch (trend) {
        'Increasing' => Icons.trending_up,
        'Decreasing' => Icons.trending_down,
        _ => Icons.trending_flat,
      };

  @override
  void dispose() {
    searchController.dispose();
    quantityController.dispose();
    locationController.dispose();
    super.dispose();
  }

  @override
  Widget build(BuildContext context) => Scaffold(
        appBar: AppBar(
          title: const Text('Smart Agriculture Market',
              style: TextStyle(fontFamily: 'Georgia', fontWeight: FontWeight.bold)),
          centerTitle: true,
        ),
        body: ListView(
          padding: const EdgeInsets.all(16),
          children: [
            const Text('Sell smarter. Get better prices.',
                textAlign: TextAlign.center,
                style: TextStyle(fontFamily: 'Georgia', fontSize: 22, fontWeight: FontWeight.bold, color: Color(0xFF1A251C))),
            const SizedBox(height: 6),
            const Text('Search agricultural crops and compare local mandi prices.',
                textAlign: TextAlign.center, style: TextStyle(color: Color(0xFF667066))),
            const SizedBox(height: 18),
            TextField(
              controller: searchController,
              onChanged: (_) => setState(() {}),
              decoration: _inputDecoration('Search agricultural product', 'Example: Mango, wheat, turmeric', Icons.search),
            ),
            const SizedBox(height: 12),
            TextField(
              controller: quantityController,
              keyboardType: TextInputType.number,
              decoration: _inputDecoration('Quantity (kg)', 'Example: 50 kg', Icons.scale),
            ),
            const SizedBox(height: 12),
            TextField(
              controller: locationController,
              decoration: _inputDecoration('Farmer location', 'Example: Nashik', Icons.location_on),
            ),
            const SizedBox(height: 18),
            const Text('Agricultural categories', style: TextStyle(fontFamily: 'Georgia', fontSize: 18, fontWeight: FontWeight.bold, color: Color(0xFF1A251C))),
            const SizedBox(height: 8),
            Wrap(
              spacing: 8,
              runSpacing: 8,
              children: categories.map((category) => ChoiceChip(
                    label: Text(category),
                    selected: selectedCategory == category,
                    onSelected: (_) => setState(() => selectedCategory = category),
                  )).toList(),
            ),
            const SizedBox(height: 18),
            FilledButton.icon(
              onPressed: isLoading ? null : recommendMarket,
              icon: const Icon(Icons.auto_awesome),
              label: Text(isLoading ? 'Loading government data...' : 'Find Best Market'),
              style: FilledButton.styleFrom(padding: const EdgeInsets.symmetric(vertical: 16)),
            ),
            if (selectedMandi != null) ...[
              const SizedBox(height: 24),
              const Text('Government Mandi Result', style: TextStyle(fontFamily: 'Georgia', fontSize: 21, fontWeight: FontWeight.bold, color: Color(0xFF1A251C))),
              const SizedBox(height: 10),
              LiveMandiCard(record: selectedMandi!),
            ] else if (selectedCrop != null) ...[
              const SizedBox(height: 24),
              const Text('Recommended Market', style: TextStyle(fontFamily: 'Georgia', fontSize: 21, fontWeight: FontWeight.bold, color: Color(0xFF1A251C))),
              const SizedBox(height: 10),
              MarketCard(crop: selectedCrop!, recommended: true),
            ],
            const SizedBox(height: 24),
            Text('Agricultural Products (${filteredCrops.length})', style: const TextStyle(fontFamily: 'Georgia', fontSize: 21, fontWeight: FontWeight.bold, color: Color(0xFF1A251C))),
            const SizedBox(height: 10),
            if (filteredCrops.isEmpty)
              const Padding(padding: EdgeInsets.all(24), child: Center(child: Text('No agricultural product found.'))),
            ...filteredCrops.map((crop) => Padding(
                  padding: const EdgeInsets.only(bottom: 12),
                  child: InkWell(
                    borderRadius: BorderRadius.circular(16),
                    onTap: () => setState(() {
                      selectedCrop = crop;
                      selectedMandi = null;
                      searchController.text = crop.name;
                    }),
                    child: MarketCard(crop: crop),
                  ),
                )),
          ],
        ),
      );

  InputDecoration _inputDecoration(String label, String hint, IconData icon) => InputDecoration(
        labelText: label,
        hintText: hint,
        prefixIcon: Icon(icon),
        border: OutlineInputBorder(borderRadius: BorderRadius.circular(12)),
      );
}

class MarketCard extends StatelessWidget {
  final Crop crop;
  final bool recommended;
  const MarketCard({super.key, required this.crop, this.recommended = false});

  Color get trendColor => switch (crop.trend) {
        'Increasing' => Colors.green,
        'Decreasing' => Colors.red,
        _ => Colors.orange,
      };

  IconData get trendIcon => switch (crop.trend) {
        'Increasing' => Icons.trending_up,
        'Decreasing' => Icons.trending_down,
        _ => Icons.trending_flat,
      };

  @override
  Widget build(BuildContext context) => Card(
        elevation: recommended ? 5 : 2,
        color: recommended ? const Color(0xFFF1F8F1) : Colors.white,
        child: Padding(
          padding: const EdgeInsets.all(16),
          child: Column(children: [
            Row(children: [
              Text(crop.emoji, style: const TextStyle(fontSize: 34)),
              const SizedBox(width: 12),
              Expanded(child: Column(crossAxisAlignment: CrossAxisAlignment.start, children: [
                Text(crop.name, style: const TextStyle(fontFamily: 'Georgia', fontSize: 19, fontWeight: FontWeight.bold, color: Color(0xFF1A251C))),
                Text(crop.category, style: const TextStyle(color: Color(0xFF667066))),
              ])),
              Text('₹${(crop.price / 100).toStringAsFixed(2)}/kg', style: const TextStyle(fontSize: 18, fontWeight: FontWeight.bold, color: Color(0xFF1F5B32))),
            ]),
            const Divider(height: 24),
            Row(children: [const Icon(Icons.store, size: 19), const SizedBox(width: 7), Expanded(child: Text('${crop.market}, ${crop.city}'))]),
            const SizedBox(height: 10),
            Row(children: [
              Icon(trendIcon, color: trendColor), const SizedBox(width: 7),
              Text('Price trend: ${crop.trend}', style: TextStyle(color: trendColor, fontWeight: FontWeight.bold)),
              const Spacer(), Text('Updated today', style: TextStyle(color: Colors.grey.shade600, fontSize: 12)),
            ]),
          ]),
        ),
      );
}

class LiveMandiCard extends StatelessWidget {
  final MandiRecord record;
  const LiveMandiCard({super.key, required this.record});

  String moneyPerKg(double pricePerQuintal) =>
      '₹${(pricePerQuintal / 100).toStringAsFixed(2)}/kg';

  @override
  Widget build(BuildContext context) => Card(
        elevation: 4,
        color: const Color(0xFFF1F8F1),
        child: Padding(
          padding: const EdgeInsets.all(16),
          child: Column(crossAxisAlignment: CrossAxisAlignment.start, children: [
            Row(children: [
              const Icon(Icons.verified, color: Color(0xFF1F5B32)),
              const SizedBox(width: 8),
              const Expanded(child: Text('Government of India mandi data',
                  style: TextStyle(fontWeight: FontWeight.bold, color: Color(0xFF1F5B32)))),
              Text(record.arrivalDate, style: TextStyle(color: Colors.grey.shade700, fontSize: 12)),
            ]),
            const Divider(height: 24),
            Text(record.commodity,
                style: const TextStyle(fontFamily: 'Georgia', fontSize: 21, fontWeight: FontWeight.bold, color: Color(0xFF1A251C))),
            Text('Variety: ${record.variety}', style: TextStyle(color: Colors.grey.shade700)),
            const SizedBox(height: 10),
            Row(children: [
              const Icon(Icons.store, size: 19),
              const SizedBox(width: 7),
              Expanded(child: Text('${record.market}, ${record.district}, ${record.state}')),
            ]),
            const SizedBox(height: 16),
            Row(children: [
              Expanded(child: _PriceValue(label: 'Minimum', value: moneyPerKg(record.minPrice))),
              Expanded(child: _PriceValue(label: 'Modal price', value: moneyPerKg(record.modalPrice), emphasized: true)),
              Expanded(child: _PriceValue(label: 'Maximum', value: moneyPerKg(record.maxPrice))),
            ]),
            const SizedBox(height: 12),
            const Text('Source: data.gov.in / AGMARKNET • Daily wholesale price',
                style: TextStyle(fontSize: 12, color: Color(0xFF506052))),
          ]),
        ),
      );
}

class _PriceValue extends StatelessWidget {
  final String label, value;
  final bool emphasized;
  const _PriceValue({required this.label, required this.value, this.emphasized = false});

  @override
  Widget build(BuildContext context) => Column(crossAxisAlignment: CrossAxisAlignment.start, children: [
        Text(label, style: TextStyle(fontSize: 12, color: Colors.grey.shade700)),
        const SizedBox(height: 3),
        Text(value, style: TextStyle(
            fontWeight: FontWeight.bold,
            color: emphasized ? const Color(0xFF1F5B32) : const Color(0xFF1A251C))),
      ]);
}
