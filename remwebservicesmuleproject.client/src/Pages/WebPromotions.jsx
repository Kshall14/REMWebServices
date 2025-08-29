import React, { useState, useEffect } from 'react';
import { IconButton, Box } from '@mui/material';
import AddCircleOutlineRoundedIcon from '@mui/icons-material/AddCircleOutlineRounded';
import DynamicTable from '../Components/DatabaseDynamicTable'
import DynamicDrawerForm from '../Components/DynamicDrawerForm';
const WebPromotions = () => {
    const [tableData, setTableData] = useState([]);
    const [drawerOpen, setDrawerOpen] = useState(false);
    const [selectedRow, setSelectedRow] = useState(null);
    // Simulate fetching from database
    useEffect(() => {
        const fetchData = async () => {
            // Replace with your actual database fetch
            const dataFromDB = [
                { id: 1, PromotionTitle: 'FallPromotion', Description: 'SomeText', ImagePath: 'someImagePath' },
                { id: 2, PromotionTitle: 'WinterSale', Description: 'DiscountsGalore', ImagePath: 'winterSale.jpg' },
                { id: 3, PromotionTitle: 'SummerVibes', Description: 'BeachyKeen', ImagePath: 'summerVibes.png' },
                { id: 4, PromotionTitle: 'SpringFling', Description: 'BloomingDeals', ImagePath: 'springFling.gif' },
                { id: 5, PromotionTitle: 'BlackFriday', Description: 'DoorBusters', ImagePath: 'blackFriday.jpg' },
                { id: 6, PromotionTitle: 'CyberMonday', Description: 'OnlineSteals', ImagePath: 'cyberMonday.png' },
                { id: 7, PromotionTitle: 'HolidayCheer', Description: 'GiftIdeas', ImagePath: 'holidayCheer.jpg' },
                { id: 8, PromotionTitle: 'BackToSchool', Description: 'PencilCaseDeals', ImagePath: 'backToSchool.png' },
                { id: 9, PromotionTitle: 'NewArrivals', Description: 'LatestTrends', ImagePath: 'newArrivals.jpg' },
                { id: 10, PromotionTitle: 'ClearanceSale', Description: 'EverythingMustGo', ImagePath: 'clearanceSale.gif' },
                { id: 11, PromotionTitle: 'FlashSale', Description: 'LimitedTimeOffer', ImagePath: 'flashSale.png' },
                { id: 12, PromotionTitle: 'DealOfTheDay', Description: 'DailySavings', ImagePath: 'dealOfTheDay.jpg' },
                { id: 13, PromotionTitle: 'BuyOneGetOneFree', Description: 'BOGODeals', ImagePath: 'bogo.jpg' },
                { id: 14, PromotionTitle: 'DiscountFrenzy', Description: 'SavingsGalore', ImagePath: 'discountFrenzy.gif' },
                { id: 15, PromotionTitle: 'LimitedTimeOffer', Description: 'DontMissOut', ImagePath: 'limitedTimeOffer.png' },
                { id: 16, PromotionTitle: 'SpecialDeals', Description: 'ExclusiveOffers', ImagePath: 'specialDeals.jpg' },
                { id: 17, PromotionTitle: 'GiftCards', Description: 'GiveTheGift', ImagePath: 'giftCards.png' },
                { id: 18, PromotionTitle: 'StudentDiscounts', Description: 'SaveOnSchool', ImagePath: 'studentDiscounts.jpg' },
                { id: 19, PromotionTitle: 'SeniorDiscounts', Description: 'SavingsForSeniors', ImagePath: 'seniorDiscounts.png' },
                { id: 20, PromotionTitle: 'MilitaryDiscounts', Description: 'ThankYouForYourService', ImagePath: 'militaryDiscounts.jpg' },
                { id: 21, PromotionTitle: 'FreeShipping', Description: 'NoExtraCharge', ImagePath: 'freeShipping.png' },
                { id: 22, PromotionTitle: 'PriceDrop', Description: 'SavingsAlert', ImagePath: 'priceDrop.jpg' },
                { id: 23, PromotionTitle: 'BundleDeals', Description: 'SaveMore', ImagePath: 'bundleDeals.gif' },
                { id: 24, PromotionTitle: 'GiftIdeas', Description: 'PerfectGifts', ImagePath: 'giftIdeas.png' },
                { id: 25, PromotionTitle: 'LastChance', Description: 'DontMissOut', ImagePath: 'lastChance.jpg' },
                { id: 26, PromotionTitle: 'ExclusiveOffers', Description: 'MembersOnly', ImagePath: 'exclusiveOffers.png' },
                { id: 27, PromotionTitle: 'EarlyAccess', Description: 'BeforeAnyoneElse', ImagePath: 'earlyAccess.gif' },
                { id: 28, PromotionTitle: 'SurpriseSale', Description: 'UnexpectedSavings', ImagePath: 'surpriseSale.jpg' },
                { id: 29, PromotionTitle: 'MysteryDiscount', Description: 'SurpriseAndSave', ImagePath: 'mysteryDiscount.png' },
                { id: 30, PromotionTitle: 'DoorBusterDeals', Description: 'EarlyBirdSavings', ImagePath: 'doorBusterDeals.jpg' },
                { id: 31, PromotionTitle: 'WeekendSale', Description: 'FridayFeeling', ImagePath: 'weekendSale.gif' },
                { id: 32, PromotionTitle: 'MidweekBlowout', Description: 'SavingsInTheMiddle', ImagePath: 'midweekBlowout.png' },
                { id: 33, PromotionTitle: 'MonthlySpecials', Description: 'SavingsAllMonth', ImagePath: 'monthlySpecials.jpg' },
                { id: 34, PromotionTitle: 'YearEndClearance', Description: 'FinalSale', ImagePath: 'yearEndClearance.gif' },
                { id: 35, PromotionTitle: 'NewYearNewYou', Description: 'ResolutionsOnSale', ImagePath: 'newYearNewYou.png' },
                { id: 36, PromotionTitle: 'ValentinesDay', Description: 'LoveIsInTheAir', ImagePath: 'valentinesDay.jpg' },
                { id: 37, PromotionTitle: 'StPatricksDay', Description: 'LuckyYou', ImagePath: 'stPatricksDay.png' },
                { id: 38, PromotionTitle: 'EasterSale', Description: 'HoppingGoodDeals', ImagePath: 'easterSale.gif' },
                { id: 39, PromotionTitle: 'MotherDay', Description: 'MomDeservesIt', ImagePath: 'mothersDay.jpg' },
                { id: 40, PromotionTitle: 'FatherDay', Description: 'DadsTheBest', ImagePath: 'fathersDay.png' },
                { id: 41, PromotionTitle: 'HalloweenSale', Description: 'SpookySavings', ImagePath: 'halloweenSale.gif' },
                { id: 42, PromotionTitle: 'ThanksgivingSale', Description: 'GobbleUpSavings', ImagePath: 'thanksgivingSale.jpg' },
                { id: 43, PromotionTitle: 'ChristmasSale', Description: 'JingleBellRock', ImagePath: 'christmasSale.png' },
                { id: 44, PromotionTitle: 'HanukkahSale', Description: 'EightDaysOfSavings', ImagePath: 'hanukkahSale.gif' },
                { id: 45, PromotionTitle: 'KwanzaaSale', Description: 'PrinciplesAndSavings', ImagePath: 'kwanzaaSale.jpg' },
                { id: 46, PromotionTitle: 'NewYearsEve', Description: 'CountdownToSavings', ImagePath: 'newYearsEve.png' },
                { id: 47, PromotionTitle: 'BirthdaySale', Description: 'HappyBirthdayToYou', ImagePath: 'birthdaySale.gif' },
                { id: 48, PromotionTitle: 'AnniversarySale', Description: 'CelebrateWithSavings', ImagePath: 'anniversarySale.jpg' },
                { id: 49, PromotionTitle: 'GraduationSale', Description: 'CongratsGrad', ImagePath: 'graduationSale.png' },
                { id: 50, PromotionTitle: 'WeddingSale', Description: 'LoveAndSavings', ImagePath: 'weddingSale.gif' }
            ];
            setTableData(dataFromDB);
        };
        fetchData();
    }, []);
    const fields = [
        { name: "PromotionTitle", label: "Promotion Title" },
        { name: "Description", label: "Description", type: "text", multiline: true, rows: 4 },
        { name: "ImagePath", label: "Image Path" }
    ];
    // Handle Add Item
    const handleAdd = () => {
        setDrawerOpen(true);
    };

    // Handle form submit (for Add Item)
    const handleSubmit = (formValues) => {
        console.log("New Item:", formValues);

        // For now just mock adding to tableData
        setTableData((prev) => [
            ...prev,
            { id: prev.length + 1, ...formValues }
        ]);
        setDrawerOpen(false);
    };
    return (
        <Box p={2}>
            {/* Add button to open drawer */}
            <Box display="flex" justifyContent="flex-end" mb={2}>
                <IconButton color="primary" onClick={() => setDrawerOpen(true)}>
                    <AddCircleOutlineRoundedIcon />
                </IconButton>
                <IconButton
                    color="secondary"
                    disabled={!selectedRow} // only enabled if a row is selected
                    onClick={() => setDrawerOpen(true)}
                >
                    Edit
                </IconButton>
            </Box>

            <DynamicTable data={tableData} onRowSelect={(row) => setSelectedRow(row)} />

            {/* Drawer */}
            <DynamicDrawerForm
                open={drawerOpen}
                onClose={() => {
                    setDrawerOpen(false);
                    setSelectedRow(null); // optional: deselect after editing
                }}
                fields={fields}
                initialValues={selectedRow || {}}
                onSubmit={(formValues) => {
                    if (selectedRow) {
                        // Edit existing row
                        setTableData((prev) =>
                            prev.map((row) =>
                                row.id === selectedRow.id ? { ...row, ...formValues } : row
                            )
                        );
                    } else {
                        // Add new row
                        setTableData((prev) => [
                            ...prev,
                            { id: prev.length + 1, ...formValues }
                        ]);
                    }
                    setDrawerOpen(false);
                    setSelectedRow(null);
                }}
            />
        </Box>
    );
};

export default WebPromotions;